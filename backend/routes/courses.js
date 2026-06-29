const express = require('express');
const router = express.Router();
const coursesController = require('../controllers/coursesController');
const authMiddleware = require('../middleware/auth');

// Public routes
router.get('/', coursesController.getAllCourses);

// Protected routes
router.post('/', authMiddleware, coursesController.createCourse);
router.put('/:id', authMiddleware, coursesController.updateCourse);
router.delete('/:id', authMiddleware, coursesController.deleteCourse);

module.exports = router;
