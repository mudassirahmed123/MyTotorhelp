const pool = require('./config/db');

(async () => {
  try {
    const [rows] = await pool.query('SELECT * FROM demo_requests');
    console.log('SUCCESS: Connected to DB.');
    console.log('Total rows in demo_requests:', rows.length);
    console.log('Rows:', JSON.stringify(rows, null, 2));
    process.exit(0);
  } catch (err) {
    console.error('ERROR querying database:', err.message);
    process.exit(1);
  }
})();
