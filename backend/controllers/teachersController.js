const pool = require('../config/db');

// Get all teachers
exports.getAllTeachers = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM teachers ORDER BY order_index ASC, id ASC');
    return res.status(200).json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    console.error('Error fetching teachers:', error);
    return res.status(500).json({ success: false, message: 'Server error retrieving teachers.', error: error.message });
  }
};

// Create teacher (Protected)
exports.createTeacher = async (req, res) => {
  try {
    const { name, subject, description, image_url, bg_color, gender, order_index } = req.body;
    if (!name || !subject) {
      return res.status(400).json({ success: false, message: 'Please provide name and subject.' });
    }
    const [result] = await pool.execute(
      'INSERT INTO teachers (name, subject, description, image_url, bg_color, gender, order_index) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        name,
        subject,
        description || '',
        image_url || '/default-teacher.png',
        bg_color || 'bg-primary-600',
        gender || 'male',
        parseInt(order_index) || 0
      ]
    );
    return res.status(201).json({
      success: true,
      message: 'Teacher created successfully!',
      data: {
        id: result.insertId,
        name,
        subject,
        description,
        image_url,
        bg_color,
        gender,
        order_index: parseInt(order_index) || 0
      }
    });
  } catch (error) {
    console.error('Error creating teacher:', error);
    return res.status(500).json({ success: false, message: 'Server error creating teacher.', error: error.message });
  }
};

// Update teacher (Protected)
exports.updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, subject, description, image_url, bg_color, gender, order_index } = req.body;
    if (!name || !subject) {
      return res.status(400).json({ success: false, message: 'Please provide name and subject.' });
    }
    const [existing] = await pool.query('SELECT * FROM teachers WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Teacher not found.' });

    await pool.execute(
      'UPDATE teachers SET name = ?, subject = ?, description = ?, image_url = ?, bg_color = ?, gender = ?, order_index = ? WHERE id = ?',
      [
        name,
        subject,
        description || '',
        image_url || '/default-teacher.png',
        bg_color || 'bg-primary-600',
        gender || 'male',
        parseInt(order_index) || 0,
        id
      ]
    );
    return res.status(200).json({
      success: true,
      message: 'Teacher updated successfully!',
      data: {
        id: parseInt(id),
        name,
        subject,
        description,
        image_url,
        bg_color,
        gender,
        order_index: parseInt(order_index) || 0
      }
    });
  } catch (error) {
    console.error('Error updating teacher:', error);
    return res.status(500).json({ success: false, message: 'Server error updating teacher.', error: error.message });
  }
};

// Delete teacher (Protected)
exports.deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT * FROM teachers WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Teacher not found.' });

    await pool.query('DELETE FROM teachers WHERE id = ?', [id]);
    return res.status(200).json({ success: true, message: 'Teacher deleted successfully!' });
  } catch (error) {
    console.error('Error deleting teacher:', error);
    return res.status(500).json({ success: false, message: 'Server error deleting teacher.', error: error.message });
  }
};
