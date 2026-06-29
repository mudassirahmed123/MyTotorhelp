const pool = require('../config/db');

// Get all courses
exports.getAllCourses = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses ORDER BY id ASC');
    
    // Parse the features stringified JSON for each course
    const formattedCourses = rows.map(course => {
      let parsedFeatures = [];
      try {
        parsedFeatures = typeof course.features === 'string' ? JSON.parse(course.features) : course.features;
      } catch (e) {
        parsedFeatures = [];
      }
      return {
        ...course,
        isQuran: course.isQuran === 1 || course.isQuran === true,
        features: parsedFeatures
      };
    });

    return res.status(200).json({
      success: true,
      count: formattedCourses.length,
      data: formattedCourses
    });
  } catch (error) {
    console.error('Error fetching courses:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error retrieving courses.',
      error: error.message
    });
  }
};

// Create a new course (Protected)
exports.createCourse = async (req, res) => {
  try {
    const { slug, title, description, icon, isQuran, features } = req.body;

    if (!slug || !title || !description || !icon || isQuran === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (slug, title, description, icon, isQuran).'
      });
    }

    // Check slug uniqueness
    const [existing] = await pool.query('SELECT * FROM courses WHERE slug = ?', [slug]);
    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `A course with the slug "${slug}" already exists.`
      });
    }

    const featuresString = Array.isArray(features) ? JSON.stringify(features) : JSON.stringify([]);

    const query = `
      INSERT INTO courses (slug, title, description, icon, isQuran, features)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const values = [
      slug,
      title,
      description,
      icon,
      isQuran ? 1 : 0,
      featuresString
    ];

    const [result] = await pool.execute(query, values);

    return res.status(201).json({
      success: true,
      message: 'Course created successfully!',
      data: {
        id: result.insertId,
        slug,
        title,
        description,
        icon,
        isQuran: !!isQuran,
        features: Array.isArray(features) ? features : []
      }
    });
  } catch (error) {
    console.error('Error creating course:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error creating course.',
      error: error.message
    });
  }
};

// Update a course (Protected)
exports.updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { slug, title, description, icon, isQuran, features } = req.body;

    if (!slug || !title || !description || !icon || isQuran === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (slug, title, description, icon, isQuran).'
      });
    }

    // Check if course exists
    const [existing] = await pool.query('SELECT * FROM courses WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Course not found.'
      });
    }

    // Check slug uniqueness for other courses
    const [duplicateSlug] = await pool.query('SELECT * FROM courses WHERE slug = ? AND id != ?', [slug, id]);
    if (duplicateSlug.length > 0) {
      return res.status(400).json({
        success: false,
        message: `A course with the slug "${slug}" already exists.`
      });
    }

    const featuresString = Array.isArray(features) ? JSON.stringify(features) : JSON.stringify([]);

    const query = `
      UPDATE courses
      SET slug = ?, title = ?, description = ?, icon = ?, isQuran = ?, features = ?
      WHERE id = ?
    `;
    const values = [
      slug,
      title,
      description,
      icon,
      isQuran ? 1 : 0,
      featuresString,
      id
    ];

    await pool.execute(query, values);

    return res.status(200).json({
      success: true,
      message: 'Course updated successfully!',
      data: {
        id: parseInt(id),
        slug,
        title,
        description,
        icon,
        isQuran: !!isQuran,
        features: Array.isArray(features) ? features : []
      }
    });
  } catch (error) {
    console.error('Error updating course:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error updating course.',
      error: error.message
    });
  }
};

// Delete a course (Protected)
exports.deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if course exists
    const [existing] = await pool.query('SELECT * FROM courses WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Course not found.'
      });
    }

    await pool.query('DELETE FROM courses WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Course deleted successfully!'
    });
  } catch (error) {
    console.error('Error deleting course:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error deleting course.',
      error: error.message
    });
  }
};
