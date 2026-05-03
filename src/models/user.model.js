const pool = require('../config/database');

const findUserByEmail = async (email) => {
    try {
        const query = 'SELECT * FROM users WHERE email = $1';
        const values = [email];
        const result = await pool.query(query, values);
        return result.rows[0] || null;
    } catch (error) {
        console.error('Error finding user:', error);
        throw error;
    }
};

const createUser = async (username, email, hashedPassword) => {
    try {
        const query = `
            INSERT INTO users (username, email, password) 
            VALUES ($1, $2, $3) 
            RETURNING id, username, email
        `;
        const values = [username, email, hashedPassword];
        const result = await pool.query(query, values);
        return result.rows[0];
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};

module.exports = {
    findUserByEmail,
    createUser
};