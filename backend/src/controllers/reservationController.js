const db = require('../config/database');

const baseQuery = `
  SELECT r.*,
    u.firstName AS clientFirstName, u.lastName AS clientLastName, u.email AS clientEmail,
    s.name AS serviceName, s.duration AS serviceDuration,
    e.firstName AS employeeFirstName, e.lastName AS employeeLastName
  FROM reservations r
  JOIN users     u ON r.userId     = u.id
  JOIN services  s ON r.serviceId  = s.id
  LEFT JOIN employees e ON r.employeeId = e.id
`;

exports.getAll = async (req, res) => {
  try {
    const { status, date, page = 1, limit = 20 } = req.query;
    let where = [];
    const params = [];

    if (req.user.role !== 'admin') { where.push('r.userId = ?'); params.push(req.user.id); }
    if (status) { where.push('r.status = ?'); params.push(status); }
    if (date)   { where.push('r.date = ?');   params.push(date); }

    const whereStr = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const offset   = (page - 1) * limit;

    const [rows]  = await db.execute(`${baseQuery} ${whereStr} ORDER BY r.date DESC, r.startTime DESC LIMIT ${limit} OFFSET ${offset}`, params);
    const [total] = await db.execute(`SELECT COUNT(*) AS cnt FROM reservations r ${whereStr}`, params);

    res.json({ reservations: rows, total: total[0].cnt, page: Number(page), pages: Math.ceil(total[0].cnt / limit) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await db.execute(`${baseQuery} WHERE r.id = ?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Réservation introuvable' });
    if (req.user.role !== 'admin' && rows[0].userId !== req.user.id)
      return res.status(403).json({ message: 'Accès refusé' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.create = async (req, res) => {
  try {
    const { serviceId, employeeId, date, startTime, notes } = req.body;
    const userId = req.user.id;

    const [service] = await db.execute('SELECT price, duration FROM services WHERE id=?', [serviceId]);
    if (!service.length) return res.status(404).json({ message: 'Service introuvable' });

    const { price, duration } = service[0];
    const mins   = parseInt(startTime.split(':')[0]) * 60 + parseInt(startTime.split(':')[1]) + duration;
    const endH   = Math.floor(mins / 60);
    const endM   = mins % 60;
    const endTime = `${String(endH).padStart(2,'0')}:${String(endM).padStart(2,'0')}`;

    if (employeeId) {
      const [conflict] = await db.execute(`
        SELECT id FROM reservations
        WHERE employeeId=? AND date=? AND status NOT IN ('cancelled')
        AND ((startTime <= ? AND endTime > ?) OR (startTime < ? AND endTime >= ?))
      `, [employeeId, date, startTime, startTime, endTime, endTime]);
      if (conflict.length) return res.status(409).json({ message: 'Ce créneau n\'est plus disponible' });
    }

    const [result] = await db.execute(
      'INSERT INTO reservations (userId, serviceId, employeeId, date, startTime, endTime, notes, totalPrice) VALUES (?,?,?,?,?,?,?,?)',
      [userId, serviceId, employeeId || null, date, startTime, endTime, notes || null, price],
    );
    const [rows] = await db.execute(`${baseQuery} WHERE r.id = ?`, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la création de la réservation' });
  }
};

exports.update = async (req, res) => {
  try {
    const { status, date, startTime, employeeId, notes } = req.body;
    const [existing] = await db.execute('SELECT * FROM reservations WHERE id=?', [req.params.id]);
    if (!existing.length) return res.status(404).json({ message: 'Réservation introuvable' });

    if (req.user.role !== 'admin' && existing[0].userId !== req.user.id)
      return res.status(403).json({ message: 'Accès refusé' });

    if (req.user.role === 'admin') {
      await db.execute(
        'UPDATE reservations SET status=?, date=?, startTime=?, employeeId=?, notes=? WHERE id=?',
        [status || existing[0].status, date || existing[0].date, startTime || existing[0].startTime,
         employeeId ?? existing[0].employeeId, notes ?? existing[0].notes, req.params.id],
      );
    } else {
      if (!['pending','confirmed'].includes(existing[0].status))
        return res.status(400).json({ message: 'Cette réservation ne peut plus être modifiée' });
      await db.execute(
        'UPDATE reservations SET status=? WHERE id=?',
        [status || existing[0].status, req.params.id],
      );
    }
    const [rows] = await db.execute(`${baseQuery} WHERE r.id = ?`, [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.cancel = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM reservations WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Réservation introuvable' });
    if (req.user.role !== 'admin' && rows[0].userId !== req.user.id)
      return res.status(403).json({ message: 'Accès refusé' });
    await db.execute("UPDATE reservations SET status='cancelled' WHERE id=?", [req.params.id]);
    res.json({ message: 'Réservation annulée' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
