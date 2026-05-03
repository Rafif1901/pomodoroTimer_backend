const { Pool } = require('pg');

const dbUrl = process.env.DATABASE_URL;

const pool = new Pool({
    connectionString: dbUrl,
});

pool.on('error', (err, client) => {
    console.error('Unexpected database error:', err);
    process.exit(-1);
});

module.exports = pool;