const pool = require('../config/database');

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId;

    const [users] = await pool.query('SELECT id, name, email, phone, bio, dateOfBirth FROM users WHERE id = ?', [
      userId
    ]);

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, phone, bio, dateOfBirth } = req.body;

    const [result] = await pool.query('UPDATE users SET name = ?, phone = ?, bio = ?, dateOfBirth = ? WHERE id = ?', [
      name,
      phone,
      bio,
      dateOfBirth,
      userId
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all users count (with optional date filter)
exports.getUsersCount = async (req, res) => {
  try {
    const { filter } = req.query; // today, week, month, year
    let dateFilter = '';

    const now = new Date();

    if (filter === 'today') {
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
      dateFilter = ` WHERE createdAt >= '${todayStart.toISOString()}' AND createdAt < '${todayEnd.toISOString()}'`;
    } else if (filter === 'week') {
      const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      dateFilter = ` WHERE createdAt >= '${weekStart.toISOString()}'`;
    } else if (filter === 'month') {
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      dateFilter = ` WHERE createdAt >= '${monthStart.toISOString()}'`;
    } else if (filter === 'year') {
      const yearStart = new Date(now.getFullYear(), 0, 1);
      dateFilter = ` WHERE createdAt >= '${yearStart.toISOString()}'`;
    }

    const [count] = await pool.query(`SELECT COUNT(*) as total FROM users${dateFilter}`);

    res.json({
      total: count[0].total,
      filter: filter || 'all'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add family member
exports.addFamilyMember = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, relationship, age } = req.body;

    if (!name || !relationship || !age) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const [result] = await pool.query(
      'INSERT INTO family_members (userId, name, relationship, age) VALUES (?, ?, ?, ?)',
      [userId, name, relationship, age]
    );

    res.status(201).json({
      message: 'Family member added successfully',
      memberId: result.insertId
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get family members
exports.getFamilyMembers = async (req, res) => {
  try {
    const userId = req.userId;

    const [members] = await pool.query('SELECT * FROM family_members WHERE userId = ?', [userId]);

    res.json(members);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete family member
exports.deleteFamilyMember = async (req, res) => {
  try {
    const { memberId } = req.params;
    const userId = req.userId;

    const [result] = await pool.query('DELETE FROM family_members WHERE id = ? AND userId = ?', [memberId, userId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Family member not found' });
    }

    res.json({ message: 'Family member deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update family member
exports.updateFamilyMember = async (req, res) => {
  try {
    const { memberId } = req.params;
    const userId = req.userId;
    const { name, relationship, age } = req.body;

    const [result] = await pool.query(
      'UPDATE family_members SET name = ?, relationship = ?, age = ? WHERE id = ? AND userId = ?',
      [name, relationship, age, memberId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Family member not found' });
    }

    res.json({ message: 'Family member updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
