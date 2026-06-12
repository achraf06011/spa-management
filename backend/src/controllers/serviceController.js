const db = require('../config/database');

exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT s.*, c.name AS categoryName
      FROM services s
      LEFT JOIN categories c ON s.categoryId = c.id
      WHERE s.isActive = 1
      ORDER BY s.id
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT s.*, c.name AS categoryName
      FROM services s
      LEFT JOIN categories c ON s.categoryId = c.id
      WHERE s.id = ?
    `, [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Service introuvable' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.create = async (req, res) => {
  try {
    const { categoryId, name, description, duration, price, emoji } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    const [result] = await db.execute(
      'INSERT INTO services (categoryId, name, description, duration, price, image, emoji) VALUES (?,?,?,?,?,?,?)',
      [categoryId || null, name, description, duration, price, image, emoji || null],
    );
    const [rows] = await db.execute('SELECT * FROM services WHERE id=?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la création du service' });
  }
};

exports.update = async (req, res) => {
  try {
    const { categoryId, name, description, duration, price, emoji, isActive } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    let query = 'UPDATE services SET categoryId=?, name=?, description=?, duration=?, price=?, emoji=?, isActive=?';
    const params = [categoryId || null, name, description, duration, price, emoji || null, isActive ?? 1];

    if (image !== undefined) { query += ', image=?'; params.push(image); }
    query += ' WHERE id=?';
    params.push(req.params.id);

    await db.execute(query, params);
    const [rows] = await db.execute('SELECT * FROM services WHERE id=?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la mise à jour' });
  }
};

exports.remove = async (req, res) => {
  try {
    await db.execute('UPDATE services SET isActive=0 WHERE id=?', [req.params.id]);
    res.json({ message: 'Service désactivé avec succès' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getCategories = async (_req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM categories WHERE type='service' ORDER BY id");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
