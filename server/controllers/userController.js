const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Get all teachers and parents
exports.getUsers = async (req, res, next) => {
    try {
        const users = await User.find({ role: { $in: ['teacher', 'parent'] } }).select('-password');
        res.json(users);
    } catch (err) {
        next(err);
    }
};

// Create a new user (Teacher or Parent)
exports.createUser = async (req, res, next) => {
    const { name, email, password, role, phone, childName, assignedClass } = req.body;

    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            name,
            email,
            password: hashedPassword,
            role,
            phone,
            childName,
            assignedClass
        });

        await user.save();

        // Send welcome email
        const { sendWelcomeEmail } = require('../utils/emailService');
        const emailRes = await sendWelcomeEmail(email, name, password, role);

        res.status(201).json({
            message: 'User created successfully',
            user: { id: user.id, name, email, role },
            previewUrl: emailRes.previewUrl
        });
    } catch (err) {
        next(err);
    }
};

// Delete a user
exports.deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.role === 'admin') {
            return res.status(403).json({ message: 'Cannot delete admin user' });
        }

        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User removed' });
    } catch (err) {
        next(err);
    }
};
