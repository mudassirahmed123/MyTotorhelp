const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middleware/auth');

// POST /api/contact - Submit form data (Public)
router.post('/', contactController.submitDemoRequest);

// GET /api/contact - Fetch all submissions (Protected)
router.get('/', authMiddleware, contactController.getAllDemoRequests);

// DELETE /api/contact/:id - Delete a submission (Protected)
router.delete('/:id', authMiddleware, contactController.deleteDemoRequest);

// PATCH /api/contact/:id/read - Mark request as read (Protected)
router.patch('/:id/read', authMiddleware, contactController.markAsRead);

module.exports = router;
