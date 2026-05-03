const pool = require('../config/database');

const createTask = async (userId, title, focusDuration) => {
    try {
        const query = `
            INSERT INTO tasks (user_id, title, focus_duration) 
            VALUES ($1, $2, $3) 
            RETURNING *
        `;
        const values = [userId, title, focusDuration || 25];
        const result = await pool.query(query, values);
        return result.rows[0];
    } catch (error) {
        throw error;
    }
};

const getAllTasks = async (userId) => {
    try {
        const query = 'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC';
        const result = await pool.query(query, [userId]);
        return result.rows;
    } catch (error) {
        throw error;
    }
};

const getTaskById = async (taskId, userId) => {
    try {
        const query = 'SELECT * FROM tasks WHERE id = $1 AND user_id = $2';
        const result = await pool.query(query, [taskId, userId]);
        return result.rows[0];
    } catch (error) {
        throw error;
    }
};

const updateTaskStatus = async (taskId, userId, status) => {
    try {
        const query = `
            UPDATE tasks 
            SET status = $1 
            WHERE id = $2 AND user_id = $3 
            RETURNING *
        `;
        const values = [status, taskId, userId];
        const result = await pool.query(query, values);
        return result.rows[0];
    } catch (error) {
        throw error;
    }
};

const deleteTask = async (taskId, userId) => {
    try {
        const query = 'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id';
        const result = await pool.query(query, [taskId, userId]);
        return result.rows[0];
    } catch (error) {
        throw error;
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTaskStatus,
    deleteTask
};