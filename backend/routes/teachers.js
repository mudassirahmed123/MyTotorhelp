const express = require('express');
const router = express.Router();
const teachersController = require('../controllers/teachersController');
const authMiddleware = require('../middleware/auth');

// Public route
router.get('/', teachersController.getAllTeachers);

// Protected routes
router.post('/', authMiddleware, teachersController.createTeacher);
router.put('/:id', authMiddleware, teachersController.updateTeacher);
router.delete('/:id', authMiddleware, teachersController.deleteTeacher);

module.exports = router;
