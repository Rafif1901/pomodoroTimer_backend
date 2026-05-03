const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const verifyToken = require('../middleware/authMiddleware');

router.use(verifyToken);

router.post('/', taskController.create);
router.get('/', taskController.getAll);
router.get('/:id', taskController.getById);
router.put('/:id/status', taskController.updateStatus);
router.delete('/:id', taskController.remove);

module.exports = router;