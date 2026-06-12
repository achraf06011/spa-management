const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const crypto   = require('crypto');
const db       = require('../config/database');
const emailSvc = require('../services/emailService');

const signToken = user =>
  jwt.sign(
    { id: user.id, email: user.email, role: user.role, firstName: user.firstName, lastName: user.lastName },
    process.env.JWT_SECRET || 'fallback_secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
  );

// ── Register ────────────────────────────────────────────────
exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone } = req.body;
    if (!firstName || !lastName || !email || !password)
      return res.status(400).json({ message: 'Tous les champs obligatoires doivent être remplis' });

    if (password.length < 6)
      return res.status(400).json({ message: 'Le mot de passe doit faire au moins 6 caractères' });

    const [existing] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0)
      return res.status(409).json({ message: 'Cette adresse email est déjà utilisée' });

    const hashed           = await bcrypt.hash(password, 10);
    const verificationToken   = crypto.randomBytes(32).toString('hex');
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    const [result] = await db.execute(
      `INSERT INTO users
         (firstName, lastName, email, password, phone, isVerified, verificationToken, verificationExpires)
       VALUES (?,?,?,?,?,0,?,?)`,
      [firstName, lastName, email, hashed, phone || null, verificationToken, verificationExpires],
    );

    // Send verification email (non-blocking — don't fail registration if email fails)
    emailSvc.sendVerificationEmail(email, firstName, verificationToken)
      .catch(err => console.error('Email send error:', err.message));

    res.status(201).json({
      message: 'Compte créé ! Vérifiez votre boîte email pour activer votre compte.',
      email,
      requiresVerification: true,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de l\'inscription' });
  }
};

// ── Verify email ─────────────────────────────────────────────
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;
    const [rows] = await db.execute(
      'SELECT id, firstName, email, isVerified FROM users WHERE verificationToken = ?',
      [token],
    );

    if (!rows.length)
      return res.status(400).json({ message: 'Lien de vérification invalide ou expiré' });

    const user = rows[0];

    if (user.isVerified)
      return res.status(200).json({ message: 'Email déjà vérifié. Vous pouvez vous connecter.', alreadyVerified: true });

    await db.execute(
      'UPDATE users SET isVerified=1, verificationToken=NULL, verificationExpires=NULL WHERE id=?',
      [user.id],
    );

    // Send welcome email
    emailSvc.sendWelcomeEmail(user.email, user.firstName)
      .catch(err => console.error('Welcome email error:', err.message));

    res.json({ message: 'Email vérifié avec succès ! Vous pouvez maintenant vous connecter.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// ── Resend verification ──────────────────────────────────────
exports.resendVerification = async (req, res) => {
  try {
    const { email } = req.body;
    const [rows] = await db.execute(
      'SELECT id, firstName, isVerified FROM users WHERE email=?', [email]
    );

    if (!rows.length)
      return res.status(404).json({ message: 'Aucun compte trouvé avec cet email' });

    const user = rows[0];
    if (user.isVerified)
      return res.status(400).json({ message: 'Ce compte est déjà vérifié' });

    const verificationToken   = crypto.randomBytes(32).toString('hex');
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await db.execute(
      'UPDATE users SET verificationToken=?, verificationExpires=? WHERE id=?',
      [verificationToken, verificationExpires, user.id],
    );

    emailSvc.sendVerificationEmail(email, user.firstName, verificationToken)
      .catch(err => console.error('Email send error:', err.message));

    res.json({ message: 'Email de vérification renvoyé !' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// ── Login ────────────────────────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email et mot de passe requis' });

    const [rows] = await db.execute(
      'SELECT id, firstName, lastName, email, phone, role, password, isActive, isVerified FROM users WHERE email = ?',
      [email],
    );
    if (!rows.length)
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });

    const user = rows[0];

    if (!user.isActive)
      return res.status(403).json({ message: 'Compte désactivé. Contactez l\'administrateur.' });

    if (!user.isVerified)
      return res.status(403).json({
        message: 'Veuillez vérifier votre adresse email avant de vous connecter.',
        requiresVerification: true,
        email: user.email,
      });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });

    delete user.password;
    delete user.isVerified;
    const token = signToken(user);
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la connexion' });
  }
};

// ── Get me ───────────────────────────────────────────────────
exports.getMe = async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, firstName, lastName, email, phone, role, avatar, createdAt FROM users WHERE id = ?',
      [req.user.id],
    );
    if (!rows.length) return res.status(404).json({ message: 'Utilisateur introuvable' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// ── Update profile ───────────────────────────────────────────
exports.updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone } = req.body;
    await db.execute(
      'UPDATE users SET firstName=?, lastName=?, phone=? WHERE id=?',
      [firstName, lastName, phone, req.user.id],
    );
    const [rows] = await db.execute(
      'SELECT id, firstName, lastName, email, phone, role FROM users WHERE id=?',
      [req.user.id],
    );
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la mise à jour' });
  }
};

// ── Change password ──────────────────────────────────────────
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!newPassword || newPassword.length < 6)
      return res.status(400).json({ message: 'Le nouveau mot de passe doit faire au moins 6 caractères' });
    const [rows] = await db.execute('SELECT password FROM users WHERE id=?', [req.user.id]);
    const match  = await bcrypt.compare(currentPassword, rows[0].password);
    if (!match) return res.status(400).json({ message: 'Mot de passe actuel incorrect' });
    const hashed = await bcrypt.hash(newPassword, 10);
    await db.execute('UPDATE users SET password=? WHERE id=?', [hashed, req.user.id]);
    res.json({ message: 'Mot de passe mis à jour avec succès' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// ── Forgot password ──────────────────────────────────────────
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const [rows] = await db.execute('SELECT id, firstName FROM users WHERE email=?', [email]);
    // Always return success to avoid user enumeration
    if (!rows.length) return res.json({ message: 'Si ce compte existe, un email vous a été envoyé.' });

    const token   = crypto.randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1h
    await db.execute('UPDATE users SET resetToken=?, resetTokenExpires=? WHERE id=?', [token, expires, rows[0].id]);
    emailSvc.sendPasswordResetEmail(email, rows[0].firstName, token)
      .catch(err => console.error('Reset email error:', err.message));
    res.json({ message: 'Si ce compte existe, un email vous a été envoyé.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// ── Reset password ───────────────────────────────────────────
exports.resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    if (!password || password.length < 6)
      return res.status(400).json({ message: 'Le mot de passe doit faire au moins 6 caractères' });
    const [rows] = await db.execute(
      'SELECT id FROM users WHERE resetToken=? AND resetTokenExpires > NOW()', [token]
    );
    if (!rows.length) return res.status(400).json({ message: 'Lien expiré ou invalide' });
    const hashed = await bcrypt.hash(password, 10);
    await db.execute(
      'UPDATE users SET password=?, resetToken=NULL, resetTokenExpires=NULL WHERE id=?',
      [hashed, rows[0].id]
    );
    res.json({ message: 'Mot de passe réinitialisé avec succès !' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
