const db = require('../config/database');

exports.getAll = async (_req, res) => {
  try {
    const [employees] = await db.execute(
      'SELECT id, firstName, lastName, email, phone, specialty, photo, bio, isActive FROM employees WHERE isActive=1 ORDER BY firstName'
    );
    for (const emp of employees) {
      const [services] = await db.execute(`
        SELECT s.id, s.name FROM employee_services es
        JOIN services s ON es.serviceId = s.id
        WHERE es.employeeId = ?
      `, [emp.id]);
      emp.services = services;
    }
    res.json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getAllAdmin = async (_req, res) => {
  try {
    const [employees] = await db.execute(
      'SELECT * FROM employees ORDER BY firstName'
    );
    for (const emp of employees) {
      const [services] = await db.execute(`
        SELECT s.id, s.name FROM employee_services es
        JOIN services s ON es.serviceId = s.id
        WHERE es.employeeId = ?
      `, [emp.id]);
      const [avail] = await db.execute(
        'SELECT * FROM employee_availability WHERE employeeId=? ORDER BY dayOfWeek, startTime',
        [emp.id]
      );
      emp.services      = services;
      emp.availability  = avail;
    }
    res.json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM employees WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Employé introuvable' });
    const [services] = await db.execute(`
      SELECT s.id, s.name FROM employee_services es
      JOIN services s ON es.serviceId=s.id WHERE es.employeeId=?
    `, [req.params.id]);
    const [avail] = await db.execute(
      'SELECT * FROM employee_availability WHERE employeeId=? ORDER BY dayOfWeek',
      [req.params.id]
    );
    res.json({ ...rows[0], services, availability: avail });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.create = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, specialty, bio, serviceIds } = req.body;
    const photo = req.file ? `/uploads/${req.file.filename}` : null;
    const [result] = await db.execute(
      'INSERT INTO employees (firstName, lastName, email, phone, specialty, photo, bio) VALUES (?,?,?,?,?,?,?)',
      [firstName, lastName, email, phone || null, specialty || null, photo, bio || null],
    );
    const empId = result.insertId;
    if (serviceIds) {
      const ids = JSON.parse(serviceIds);
      for (const sid of ids) {
        await db.execute('INSERT IGNORE INTO employee_services (employeeId, serviceId) VALUES (?,?)', [empId, sid]);
      }
    }
    const [rows] = await db.execute('SELECT * FROM employees WHERE id=?', [empId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la création' });
  }
};

exports.update = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, specialty, bio, isActive, serviceIds } = req.body;
    const photo = req.file ? `/uploads/${req.file.filename}` : undefined;
    let query = 'UPDATE employees SET firstName=?, lastName=?, email=?, phone=?, specialty=?, bio=?, isActive=?';
    const params = [firstName, lastName, email, phone || null, specialty || null, bio || null, isActive ?? 1];
    if (photo !== undefined) { query += ', photo=?'; params.push(photo); }
    query += ' WHERE id=?';
    params.push(req.params.id);
    await db.execute(query, params);

    if (serviceIds !== undefined) {
      await db.execute('DELETE FROM employee_services WHERE employeeId=?', [req.params.id]);
      const ids = JSON.parse(serviceIds);
      for (const sid of ids) {
        await db.execute('INSERT IGNORE INTO employee_services (employeeId, serviceId) VALUES (?,?)', [req.params.id, sid]);
      }
    }
    const [rows] = await db.execute('SELECT * FROM employees WHERE id=?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la mise à jour' });
  }
};

exports.remove = async (req, res) => {
  try {
    await db.execute('UPDATE employees SET isActive=0 WHERE id=?', [req.params.id]);
    res.json({ message: 'Employé désactivé avec succès' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.getAvailableSlots = async (req, res) => {
  try {
    const { date, serviceId, employeeId } = req.query;
    if (!date || !serviceId) return res.status(400).json({ message: 'Date et service requis' });

    const dayOfWeek = new Date(date).getDay();

    let empQuery = `
      SELECT DISTINCT e.id, e.firstName, e.lastName, ea.startTime, ea.endTime
      FROM employees e
      JOIN employee_availability ea ON ea.employeeId = e.id AND ea.dayOfWeek = ?
      JOIN employee_services es ON es.employeeId = e.id AND es.serviceId = ?
      WHERE e.isActive = 1
    `;
    const params = [dayOfWeek, serviceId];
    if (employeeId) { empQuery += ' AND e.id = ?'; params.push(employeeId); }

    const [employees] = await db.execute(empQuery, params);

    const [service]   = await db.execute('SELECT duration FROM services WHERE id=?', [serviceId]);
    const duration    = service[0]?.duration || 60;

    const slots = [];
    for (const emp of employees) {
      const [booked] = await db.execute(`
        SELECT startTime, endTime FROM reservations
        WHERE employeeId=? AND date=? AND status NOT IN ('cancelled')
      `, [emp.id, date]);

      const empStart = parseInt(emp.startTime.replace(':','').replace(':','').slice(0,4));
      const empEnd   = parseInt(emp.endTime.replace(':','').replace(':','').slice(0,4));

      for (let h = Math.floor(empStart/100); h < Math.floor(empEnd/100); h++) {
        for (let m = 0; m < 60; m += 30) {
          const slotTime = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
          const endMins  = h * 60 + m + duration;
          const endH     = Math.floor(endMins / 60);
          const endM     = endMins % 60;
          const endTime  = `${String(endH).padStart(2,'0')}:${String(endM).padStart(2,'0')}`;

          const conflict = booked.some(b => {
            const bStart = b.startTime.slice(0,5);
            const bEnd   = b.endTime.slice(0,5);
            return slotTime < bEnd && endTime > bStart;
          });

          if (!conflict) {
            slots.push({ employeeId: emp.id, employeeName: `${emp.firstName} ${emp.lastName}`, time: slotTime, endTime });
          }
        }
      }
    }
    res.json(slots);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
