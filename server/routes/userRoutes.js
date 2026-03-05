const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const { createUserValidation } = require('../utils/validators');

// @route   GET api/users
// @desc    Get all teachers and parents (Admins and Teachers can view)
router.get('/', authMiddleware, roleMiddleware(['admin', 'teacher']), userController.getUsers);

// @route   POST api/users
// @desc    Create a new teacher or parent (Admin only)
router.post('/', authMiddleware, roleMiddleware(['admin']), createUserValidation, userController.createUser);

// @route   DELETE api/users/:id
// @desc    Remove a user (Admin only)
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), userController.deleteUser);

module.exports = router;
