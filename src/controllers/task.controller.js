const taskModel = require('../models/task.model');

const create = async (req, res) => {
    try {
        const { title, focusDuration } = req.body;
        const userId = req.user.id;

        const newTask = await taskModel.createTask(userId, title, focusDuration);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: 'Failed to create task', error: error.message });
    }
};

const getAll = async (req, res) => {
    try {
        const userId = req.user.id;
        const tasks = await taskModel.getAllTasks(userId);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch tasks', error: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await taskModel.getTaskById(taskId, userId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch task details', error: error.message });
    }
};

const updateStatus = async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;
        const { status } = req.body;

        const updatedTask = await taskModel.updateTaskStatus(taskId, userId, status);
        if (!updatedTask) {
            return res.status(404).json({ message: 'Task not found or failed to update' });
        }
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update task status', error: error.message });
    }
};

const remove = async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const deletedTask = await taskModel.deleteTask(taskId, userId);
        if (!deletedTask) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete task', error: error.message });
    }
};

module.exports = { create, getAll, getById, updateStatus, remove };