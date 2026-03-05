const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const { registerValidation, loginValidation } = require('../utils/validators');

// @route   POST api/auth/register
// @desc    Register a user (Admin only)
router.post('/register', authMiddleware, roleMiddleware(['admin']), registerValidation, authController.register);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
router.post('/login', loginValidation, authController.login);

// @route   GET api/auth/me
// @desc    Get current user (optional helper)
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const User = require('../models/User');
        const user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
