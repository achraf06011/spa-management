const db = require('../config/database');

exports.getDashboard = async (_req, res) => {
  try {
    const [[totalRes]]      = await db.execute("SELECT COUNT(*) AS cnt FROM reservations");
    const [[monthRes]]      = await db.execute("SELECT COUNT(*) AS cnt FROM reservations WHERE MONTH(date)=MONTH(CURDATE()) AND YEAR(date)=YEAR(CURDATE())");
    const [[revenue]]       = await db.execute("SELECT COALESCE(SUM(amount),0) AS total FROM payments WHERE status='completed'");
    const [[monthRevenue]]  = await db.execute("SELECT COALESCE(SUM(amount),0) AS total FROM payments WHERE status='completed' AND MONTH(createdAt)=MONTH(CURDATE()) AND YEAR(createdAt)=YEAR(CURDATE())");
    const [[totalClients]]  = await db.execute("SELECT COUNT(*) AS cnt FROM users WHERE role='client'");
    const [[newClients]]    = await db.execute("SELECT COUNT(*) AS cnt FROM users WHERE role='client' AND MONTH(createdAt)=MONTH(CURDATE()) AND YEAR(createdAt)=YEAR(CURDATE())");
    const [[totalEmployees]]= await db.execute("SELECT COUNT(*) AS cnt FROM employees WHERE isActive=1");
    const [[pendingRes]]    = await db.execute("SELECT COUNT(*) AS cnt FROM reservations WHERE status='pending'");

    res.json({
      totalReservations: totalRes.cnt,
      monthReservations: monthRes.cnt,
      totalRevenue:      Number(revenue.total),
      monthRevenue:      Number(monthRevenue.total),
      totalClients:      totalClients.cnt,
      newClients:        newClients.cnt,
      totalEmployees:    totalEmployees.cnt,
      pendingReservations: pendingRes.cnt,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getMonthlyReservations = async (_req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT DATE_FORMAT(date, '%Y-%m') AS month,
             COUNT(*) AS total,
             SUM(status='confirmed')  AS confirmed,
             SUM(status='completed')  AS completed,
             SUM(status='cancelled')  AS cancelled
      FROM reservations
      WHERE date >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
      GROUP BY month ORDER BY month
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getPopularServices = async (_req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT s.name, s.emoji, COUNT(r.id) AS bookings,
             COALESCE(SUM(r.totalPrice),0) AS revenue
      FROM services s
      LEFT JOIN reservations r ON r.serviceId = s.id AND r.status != 'cancelled'
      GROUP BY s.id ORDER BY bookings DESC LIMIT 8
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getTopEmployees = async (_req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT e.firstName, e.lastName, e.specialty, COUNT(r.id) AS bookings,
             COALESCE(AVG(rv.rating), 0) AS avgRating
      FROM employees e
      LEFT JOIN reservations r  ON r.employeeId = e.id AND r.status != 'cancelled'
      LEFT JOIN reviews rv      ON rv.userId = r.userId AND rv.serviceId = r.serviceId
      WHERE e.isActive = 1
      GROUP BY e.id ORDER BY bookings DESC LIMIT 5
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getRevenueByMonth = async (_req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT DATE_FORMAT(createdAt, '%Y-%m') AS month,
             SUM(amount) AS revenue
      FROM payments WHERE status='completed'
        AND createdAt >= DATE_SUB(NOW(), INTERVAL 12 MONTH)
      GROUP BY month ORDER BY month
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
