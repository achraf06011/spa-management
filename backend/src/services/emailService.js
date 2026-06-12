const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_FROM,
    pass: process.env.EMAIL_PASS,
  },
});

const baseTemplate = (content) => `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>SPA Luxury Manager</title>
</head>
<body style="margin:0;padding:0;background:#F8F5F0;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F5F0;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.08);">

        <!-- Header -->
        <tr>
          <td style="background:#111827;padding:36px 40px;text-align:center;">
            <div style="display:inline-flex;align-items:center;gap:10px;">
              <div style="width:40px;height:40px;background:#D4AF37;border-radius:50%;display:inline-block;line-height:40px;text-align:center;font-size:20px;">✦</div>
              <span style="font-family:Georgia,serif;font-size:22px;font-weight:600;color:#ffffff;letter-spacing:1px;">
                SPA <span style="color:#D4AF37;">Luxury</span>
              </span>
            </div>
          </td>
        </tr>

        <!-- Gold line -->
        <tr><td style="height:4px;background:linear-gradient(90deg,#D4AF37,#F0D060,#D4AF37);"></td></tr>

        <!-- Content -->
        <tr><td style="padding:40px;">
          ${content}
        </td></tr>

        <!-- Footer -->
        <tr>
          <td style="background:#F8F5F0;padding:24px 40px;text-align:center;border-top:1px solid #EDE8E1;">
            <p style="margin:0;font-size:12px;color:#9CA3AF;">
              © ${new Date().getFullYear()} SPA Luxury Manager — L'art du bien-être
            </p>
            <p style="margin:6px 0 0;font-size:11px;color:#D1D5DB;">
              123 Avenue du Bien-être, Casablanca, Maroc
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

exports.sendVerificationEmail = async (to, firstName, token) => {
  const url  = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;

  const content = `
    <h1 style="font-family:Georgia,serif;font-size:28px;color:#111827;margin:0 0 8px;">
      Bienvenue, ${firstName} ! ✨
    </h1>
    <div style="width:48px;height:2px;background:#D4AF37;margin:0 0 20px;"></div>
    <p style="font-size:15px;color:#6B7280;line-height:1.7;margin:0 0 24px;">
      Merci de nous rejoindre. Pour activer votre compte et commencer à réserver vos soins, veuillez confirmer votre adresse email en cliquant sur le bouton ci-dessous.
    </p>
    <div style="text-align:center;margin:32px 0;">
      <a href="${url}" style="display:inline-block;background:#D4AF37;color:#ffffff;font-weight:600;font-size:15px;padding:16px 40px;border-radius:50px;text-decoration:none;letter-spacing:0.5px;box-shadow:0 4px 24px rgba(212,175,55,0.35);">
        Vérifier mon adresse email
      </a>
    </div>
    <p style="font-size:13px;color:#9CA3AF;text-align:center;margin:0 0 8px;">
      Ce lien expire dans <strong>24 heures</strong>.
    </p>
    <p style="font-size:13px;color:#9CA3AF;text-align:center;margin:0;">
      Si vous n'avez pas créé de compte, ignorez cet email.
    </p>
    <div style="margin-top:32px;padding:20px;background:#F8F5F0;border-radius:12px;">
      <p style="margin:0;font-size:12px;color:#9CA3AF;">
        Si le bouton ne fonctionne pas, copiez ce lien dans votre navigateur :<br/>
        <a href="${url}" style="color:#D4AF37;word-break:break-all;">${url}</a>
      </p>
    </div>`;

  await transporter.sendMail({
    from: `"${process.env.EMAIL_NAME}" <${process.env.EMAIL_FROM}>`,
    to,
    subject: '✦ Confirmez votre email — SPA Luxury Manager',
    html: baseTemplate(content),
  });
};

exports.sendWelcomeEmail = async (to, firstName) => {
  const content = `
    <h1 style="font-family:Georgia,serif;font-size:28px;color:#111827;margin:0 0 8px;">
      Compte vérifié ! 🎉
    </h1>
    <div style="width:48px;height:2px;background:#D4AF37;margin:0 0 20px;"></div>
    <p style="font-size:15px;color:#6B7280;line-height:1.7;margin:0 0 24px;">
      Votre compte a été activé avec succès, <strong>${firstName}</strong>. Vous pouvez maintenant réserver vos soins en ligne et profiter de tous nos services exclusifs.
    </p>
    <div style="text-align:center;margin:32px 0;">
      <a href="${process.env.FRONTEND_URL}/booking" style="display:inline-block;background:#D4AF37;color:#ffffff;font-weight:600;font-size:15px;padding:16px 40px;border-radius:50px;text-decoration:none;letter-spacing:0.5px;">
        Réserver mon premier soin
      </a>
    </div>
    <div style="display:grid;gap:12px;margin-top:24px;">
      <div style="padding:16px;background:#F8F5F0;border-radius:12px;display:flex;align-items:center;gap:12px;">
        <span style="font-size:24px;">💆</span>
        <div>
          <p style="margin:0;font-weight:600;color:#111827;font-size:14px;">10 soins exclusifs</p>
          <p style="margin:0;font-size:12px;color:#9CA3AF;">Massages, hammam, soins visage et plus</p>
        </div>
      </div>
    </div>`;

  await transporter.sendMail({
    from: `"${process.env.EMAIL_NAME}" <${process.env.EMAIL_FROM}>`,
    to,
    subject: '✦ Bienvenue dans votre espace bien-être — SPA Luxury',
    html: baseTemplate(content),
  });
};

exports.sendPasswordResetEmail = async (to, firstName, token) => {
  const url = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
  const content = `
    <h1 style="font-family:Georgia,serif;font-size:28px;color:#111827;margin:0 0 8px;">
      Réinitialisation du mot de passe
    </h1>
    <div style="width:48px;height:2px;background:#D4AF37;margin:0 0 20px;"></div>
    <p style="font-size:15px;color:#6B7280;line-height:1.7;margin:0 0 24px;">
      Bonjour ${firstName}, vous avez demandé la réinitialisation de votre mot de passe. Cliquez ci-dessous pour en choisir un nouveau.
    </p>
    <div style="text-align:center;margin:32px 0;">
      <a href="${url}" style="display:inline-block;background:#111827;color:#ffffff;font-weight:600;font-size:15px;padding:16px 40px;border-radius:50px;text-decoration:none;">
        Réinitialiser mon mot de passe
      </a>
    </div>
    <p style="font-size:13px;color:#9CA3AF;text-align:center;">Ce lien expire dans <strong>1 heure</strong>. Si vous n'avez pas fait cette demande, ignorez cet email.</p>`;

  await transporter.sendMail({
    from: `"${process.env.EMAIL_NAME}" <${process.env.EMAIL_FROM}>`,
    to,
    subject: '✦ Réinitialisation de mot de passe — SPA Luxury',
    html: baseTemplate(content),
  });
};

exports.verifyConnection = async () => {
  try {
    await transporter.verify();
    console.log('  Email service connected ✓');
  } catch (err) {
    console.warn('  Email service warning:', err.message);
  }
};
