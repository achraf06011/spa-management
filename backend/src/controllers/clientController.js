const db = require('../config/database');

exports.getAll = async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    let where = ["role = 'client'"];
    const params = [];
    if (search) {
      where.push('(firstName LIKE ? OR lastName LIKE ? OR email LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    const whereStr = `WHERE ${where.join(' AND ')}`;
    const offset   = (page - 1) * limit;
    const [rows]  = await db.execute(
      `SELECT id, firstName, lastName, email, phone, isActive, createdAt FROM users ${whereStr} ORDER BY createdAt DESC LIMIT ${limit} OFFSET ${offset}`,
      params
    );
    const [total] = await db.execute(`SELECT COUNT(*) AS cnt FROM users ${whereStr}`, params);
    for (const client of rows) {
      const [[stats]] = await db.execute(
        "SELECT COUNT(*) AS total, SUM(status='completed') AS completed FROM reservations WHERE userId=?",
        [client.id]
      );
      client.totalReservations     = stats.total;
      client.completedReservations = stats.completed;
    }
    res.json({ clients: rows, total: total[0].cnt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT id, firstName, lastName, email, phone, isActive, createdAt FROM users WHERE id=? AND role='client'",
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Client introuvable' });

    const [reservations] = await db.execute(`
      SELECT r.*, s.name AS serviceName, e.firstName AS empFirst, e.lastName AS empLast
      FROM reservations r
      JOIN services s ON r.serviceId = s.id
      LEFT JOIN employees e ON r.employeeId = e.id
      WHERE r.userId = ? ORDER BY r.date DESC LIMIT 10
    `, [req.params.id]);

    res.json({ ...rows[0], reservations });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.toggleActive = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT isActive FROM users WHERE id=? AND role='client'", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Client introuvable' });
    const newVal = rows[0].isActive ? 0 : 1;
    await db.execute('UPDATE users SET isActive=? WHERE id=?', [newVal, req.params.id]);
    res.json({ message: newVal ? 'Compte activé' : 'Compte désactivé', isActive: !!newVal });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
