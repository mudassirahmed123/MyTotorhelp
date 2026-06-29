const pool = require('../config/db');
const { sendDemoRequestEmail } = require('../services/emailService');
const { sendWhatsAppNotification } = require('../services/whatsappService');

// Submit a new demo request (contact form submission)
exports.submitDemoRequest = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !phone || !subject) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields (Name, Email, Phone, and Course).'
      });
    }

    // Insert query
    const query = `
      INSERT INTO demo_requests (name, email, phone, subject, message)
      VALUES (?, ?, ?, ?, ?)
    `;
    const values = [name, email, phone, subject, message || ''];

    const [result] = await pool.execute(query, values);

    // Send notification email (asynchronously, so it doesn't block the API response)
    sendDemoRequestEmail({ name, email, phone, subject, message });

    // Send WhatsApp notification
    sendWhatsAppNotification({ name, email, phone, subject, message });

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your request for a Free Demo has been submitted and saved successfully.',
      requestId: result.insertId
    });
  } catch (error) {
    console.error('Error saving demo request:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
      error: error.message
    });
  }
};

// Fetch all demo requests (for administration / testing purposes)
exports.getAllDemoRequests = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM demo_requests ORDER BY created_at DESC');
    return res.status(200).json({
      success: true,
      count: rows.length,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching demo requests:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error. Could not retrieve requests.',
      error: error.message
    });
  }
};

// Delete a demo request (Protected)
exports.deleteDemoRequest = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if it exists
    const [existing] = await pool.query('SELECT * FROM demo_requests WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Request not found.'
      });
    }

    await pool.query('DELETE FROM demo_requests WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Demo request deleted successfully!'
    });
  } catch (error) {
    console.error('Error deleting demo request:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error. Could not delete request.',
      error: error.message
    });
  }
};

// Mark a demo request as read (Protected)
exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if it exists
    const [existing] = await pool.query('SELECT * FROM demo_requests WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Request not found.'
      });
    }

    await pool.execute('UPDATE demo_requests SET is_read = 1 WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Demo request marked as read successfully!'
    });
  } catch (error) {
    console.error('Error marking demo request as read:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error. Could not update request status.',
      error: error.message
    });
  }
};

