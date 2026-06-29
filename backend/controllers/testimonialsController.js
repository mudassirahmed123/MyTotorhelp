const pool = require('../config/db');

// Get all testimonials
exports.getAllTestimonials = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM testimonials ORDER BY id ASC');
    return res.status(200).json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return res.status(500).json({ success: false, message: 'Server error retrieving testimonials.', error: error.message });
  }
};

// Create testimonial (Protected)
exports.createTestimonial = async (req, res) => {
  try {
    const { name, role, content, rating } = req.body;
    if (!name || !role || !content || !rating) {
      return res.status(400).json({ success: false, message: 'Please provide name, role, content, and rating.' });
    }
    const [result] = await pool.execute(
      'INSERT INTO testimonials (name, role, content, rating) VALUES (?, ?, ?, ?)',
      [name, role, content, parseInt(rating)]
    );
    return res.status(201).json({
      success: true,
      message: 'Testimonial created successfully!',
      data: { id: result.insertId, name, role, content, rating: parseInt(rating) }
    });
  } catch (error) {
    console.error('Error creating testimonial:', error);
    return res.status(500).json({ success: false, message: 'Server error creating testimonial.', error: error.message });
  }
};

// Update testimonial (Protected)
exports.updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, content, rating } = req.body;
    if (!name || !role || !content || !rating) {
      return res.status(400).json({ success: false, message: 'Please provide all fields.' });
    }
    const [existing] = await pool.query('SELECT * FROM testimonials WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Testimonial not found.' });

    await pool.execute(
      'UPDATE testimonials SET name = ?, role = ?, content = ?, rating = ? WHERE id = ?',
      [name, role, content, parseInt(rating), id]
    );
    return res.status(200).json({ success: true, message: 'Testimonial updated successfully!', data: { id: parseInt(id), name, role, content, rating: parseInt(rating) } });
  } catch (error) {
    console.error('Error updating testimonial:', error);
    return res.status(500).json({ success: false, message: 'Server error updating testimonial.', error: error.message });
  }
};

// Delete testimonial (Protected)
exports.deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT * FROM testimonials WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Testimonial not found.' });

    await pool.query('DELETE FROM testimonials WHERE id = ?', [id]);
    return res.status(200).json({ success: true, message: 'Testimonial deleted successfully!' });
  } catch (error) {
    console.error('Error deleting testimonial:', error);
    return res.status(500).json({ success: false, message: 'Server error deleting testimonial.', error: error.message });
  }
};
