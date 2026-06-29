const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const defaultCourses = require('./defaultCourses');
const defaultTestimonials = require('./defaultTestimonials');
const defaultTeachers = require('./defaultTeachers');
require('dotenv').config();

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'mytutorhelp_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection and automatically initialize/heal tables on start
(async () => {
  try {
    // 1. Create a temporary connection without database name to ensure the database itself exists
    const tempConnection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || ''
    });
    await tempConnection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'mytutorhelp_db'}\``);
    await tempConnection.end();

    // 2. Connect using the pool
    const connection = await pool.getConnection();
    console.log('Successfully connected to the MySQL database: ' + (process.env.DB_NAME || 'mytutorhelp_db'));

    // 3. Create demo_requests table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS demo_requests (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        subject VARCHAR(100) NOT NULL,
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 4. Self-healing check: Verify if the 'subject' column exists in an already existing table
    const [columns] = await connection.query(`SHOW COLUMNS FROM demo_requests LIKE 'subject'`);
    if (columns.length === 0) {
      console.log('⚠️ Database Table matches an older schema. Adding missing "subject" column to "demo_requests"...');
      await connection.query(`ALTER TABLE demo_requests ADD COLUMN subject VARCHAR(100) NOT NULL AFTER phone`);
      console.log('✅ "subject" column added successfully to database.');
    }

    // Check if 'created_at' column exists in demo_requests
    const [createdAtCols] = await connection.query(`SHOW COLUMNS FROM demo_requests LIKE 'created_at'`);
    if (createdAtCols.length === 0) {
      console.log('⚠️ Database Table matches an older schema. Adding missing "created_at" column to "demo_requests"...');
      await connection.query(`ALTER TABLE demo_requests ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`);
      console.log('✅ "created_at" column added successfully to database.');
    }

    // Check if 'is_read' column exists in demo_requests
    const [isReadCols] = await connection.query(`SHOW COLUMNS FROM demo_requests LIKE 'is_read'`);
    if (isReadCols.length === 0) {
      console.log('⚠️ Database Table matches an older schema. Adding missing "is_read" column to "demo_requests"...');
      await connection.query(`ALTER TABLE demo_requests ADD COLUMN is_read TINYINT(1) NOT NULL DEFAULT 0`);
      console.log('✅ "is_read" column added successfully to database.');
    }

    // 5. Create admin_users table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Seed default admin if table is empty
    const [admins] = await connection.query('SELECT * FROM admin_users LIMIT 1');
    if (admins.length === 0) {
      console.log('👤 Seeding default admin user...');
      const hashedPassword = await bcrypt.hash('adminpassword123', 10);
      await connection.query(
        'INSERT INTO admin_users (username, password) VALUES (?, ?)',
        ['admin', hashedPassword]
      );
      console.log('✅ Default admin user created! (Username: admin, Password: adminpassword123)');
    }

    // 6. Create courses table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        slug VARCHAR(100) NOT NULL UNIQUE,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        icon VARCHAR(100) NOT NULL,
        isQuran BOOLEAN NOT NULL,
        features TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Seed default courses if table is empty
    const [courses] = await connection.query('SELECT * FROM courses LIMIT 1');
    if (courses.length === 0) {
      console.log('📚 Seeding default courses into database...');
      for (const course of defaultCourses) {
        await connection.query(
          'INSERT INTO courses (slug, title, description, icon, isQuran, features) VALUES (?, ?, ?, ?, ?, ?)',
          [
            course.slug,
            course.title,
            course.description,
            course.icon,
            course.isQuran ? 1 : 0,
            JSON.stringify(course.features)
          ]
        );
      }
      console.log(`✅ Seeded ${defaultCourses.length} default courses successfully.`);
    }


    // 7. Create testimonials table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        rating INT NOT NULL DEFAULT 5,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Seed default testimonials if table is empty
    const [testimonials] = await connection.query('SELECT * FROM testimonials LIMIT 1');
    if (testimonials.length === 0) {
      console.log('⭐ Seeding default testimonials...');
      for (const t of defaultTestimonials) {
        await connection.query(
          'INSERT INTO testimonials (name, role, content, rating) VALUES (?, ?, ?, ?)',
          [t.name, t.role, t.content, t.rating]
        );
      }
      console.log(`✅ Seeded ${defaultTestimonials.length} testimonials successfully.`);
    }

    // 8. Create teachers table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS teachers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        subject VARCHAR(255) NOT NULL,
        description TEXT,
        image_url VARCHAR(500) DEFAULT '/default-teacher.png',
        bg_color VARCHAR(100) DEFAULT 'bg-primary-600',
        gender ENUM('male', 'female') DEFAULT 'male',
        order_index INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Check if 'order_index' column exists in teachers table (self-healing)
    const [orderCols] = await connection.query(`SHOW COLUMNS FROM teachers LIKE 'order_index'`);
    if (orderCols.length === 0) {
      console.log('⚠️ Database Table matches an older schema. Adding missing "order_index" column to "teachers"...');
      await connection.query(`ALTER TABLE teachers ADD COLUMN order_index INT NOT NULL DEFAULT 0`);
      console.log('✅ "order_index" column added successfully to database.');
    }

    // Seed default teachers if table is empty
    const [teachers] = await connection.query('SELECT * FROM teachers LIMIT 1');
    if (teachers.length === 0) {
      console.log('👨‍🏫 Seeding default teachers...');
      for (const t of defaultTeachers) {
        await connection.query(
          'INSERT INTO teachers (name, subject, description, image_url, bg_color, gender, order_index) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [t.name, t.subject, t.description, t.image_url, t.bg_color, t.gender, t.order_index || 0]
        );
      }
      console.log(`✅ Seeded ${defaultTeachers.length} teachers successfully.`);
    }

    connection.release();
  } catch (err) {
    console.error('❌ Error connecting to or initializing the database:', err.message);
    console.error('IMPORTANT: Please verify that XAMPP Apache and MySQL are running and your backend/.env configurations are correct.');
  }
})();

module.exports = pool;
