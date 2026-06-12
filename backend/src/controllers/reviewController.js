const db = require('../config/database');

exports.getAll = async (req, res) => {
  try {
    const { serviceId, published } = req.query;
    let where = [];
    const params = [];
    if (published !== 'all') { where.push('r.isPublished = 1'); }
    if (serviceId) { where.push('r.serviceId = ?'); params.push(serviceId); }
    const whereStr = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const [rows] = await db.execute(`
      SELECT r.*, u.firstName, u.lastName, s.name AS serviceName
      FROM reviews r
      JOIN users u ON r.userId = u.id
      JOIN services s ON r.serviceId = s.id
      ${whereStr} ORDER BY r.createdAt DESC LIMIT 50
    `, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.create = async (req, res) => {
  try {
    const { serviceId, reservationId, rating, comment } = req.body;
    const userId = req.user.id;

    if (rating < 1 || rating > 5)
      return res.status(400).json({ message: 'La note doit être entre 1 et 5' });

    const [existing] = await db.execute(
      'SELECT id FROM reviews WHERE userId=? AND serviceId=?', [userId, serviceId]
    );
    if (existing.length)
      return res.status(409).json({ message: 'Vous avez déjà noté ce service' });

    const [result] = await db.execute(
      'INSERT INTO reviews (userId, serviceId, reservationId, rating, comment) VALUES (?,?,?,?,?)',
      [userId, serviceId, reservationId || null, rating, comment || null],
    );
    const [rows] = await db.execute(`
      SELECT r.*, u.firstName, u.lastName, s.name AS serviceName
      FROM reviews r JOIN users u ON r.userId=u.id JOIN services s ON r.serviceId=s.id
      WHERE r.id=?
    `, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la création' });
  }
};

exports.togglePublish = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT isPublished FROM reviews WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Avis introuvable' });
    const newVal = rows[0].isPublished ? 0 : 1;
    await db.execute('UPDATE reviews SET isPublished=? WHERE id=?', [newVal, req.params.id]);
    res.json({ message: newVal ? 'Avis publié' : 'Avis masqué', isPublished: !!newVal });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.remove = async (req, res) => {
  try {
    await db.execute('DELETE FROM reviews WHERE id=?', [req.params.id]);
    res.json({ message: 'Avis supprimé' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
