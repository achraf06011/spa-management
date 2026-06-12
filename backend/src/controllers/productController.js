const db = require('../config/database');

exports.getAll = async (req, res) => {
  try {
    const { categoryId, active } = req.query;
    let where = [];
    const params = [];
    if (active !== 'all') { where.push('p.isActive = 1'); }
    if (categoryId) { where.push('p.categoryId = ?'); params.push(categoryId); }
    const whereStr = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const [rows] = await db.execute(`
      SELECT p.*, c.name AS categoryName
      FROM products p LEFT JOIN categories c ON p.categoryId = c.id
      ${whereStr} ORDER BY p.name
    `, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT p.*, c.name AS categoryName
      FROM products p LEFT JOIN categories c ON p.categoryId = c.id
      WHERE p.id = ?
    `, [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Produit introuvable' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.create = async (req, res) => {
  try {
    const { categoryId, name, description, price, stock } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    const [result] = await db.execute(
      'INSERT INTO products (categoryId, name, description, price, stock, image) VALUES (?,?,?,?,?,?)',
      [categoryId || null, name, description, price, stock || 0, image],
    );
    const [rows] = await db.execute('SELECT * FROM products WHERE id=?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la création' });
  }
};

exports.update = async (req, res) => {
  try {
    const { categoryId, name, description, price, stock, isActive } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;
    let query = 'UPDATE products SET categoryId=?, name=?, description=?, price=?, stock=?, isActive=?';
    const params = [categoryId || null, name, description, price, stock ?? 0, isActive ?? 1];
    if (image !== undefined) { query += ', image=?'; params.push(image); }
    query += ' WHERE id=?';
    params.push(req.params.id);
    await db.execute(query, params);
    const [rows] = await db.execute('SELECT * FROM products WHERE id=?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.remove = async (req, res) => {
  try {
    await db.execute('UPDATE products SET isActive=0 WHERE id=?', [req.params.id]);
    res.json({ message: 'Produit désactivé' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.updateStock = async (req, res) => {
  try {
    const { stock } = req.body;
    await db.execute('UPDATE products SET stock=? WHERE id=?', [stock, req.params.id]);
    res.json({ message: 'Stock mis à jour' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getProductCategories = async (_req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM categories WHERE type='product' ORDER BY id");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
