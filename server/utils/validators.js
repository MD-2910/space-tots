const { body, validationResult } = require('express-validator');

// Middleware to handle validation errors
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: errors.array()[0].msg // Return the first error message for simplicity
        });
    }
    next();
};

// Auth Validations
const registerValidation = [
    body('name', 'Name is required').not().isEmpty().trim().escape(),
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
    body('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    body('role', 'Valid role is required').isIn(['admin', 'teacher', 'parent']),
    validate
];

const loginValidation = [
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
    body('password', 'Password is required').exists(),
    validate
];

// Student Validations
const addStudentValidation = [
    body('name', 'Student name is required').not().isEmpty().trim().escape(),
    body('age', 'Valid age is required').isInt({ min: 1, max: 20 }),
    body('className', 'Class name is required').not().isEmpty().trim(),
    body('admissionNumber', 'Admission number is required').not().isEmpty().trim(),
    body('parentEmail', 'Valid parent email is required').isEmail().normalizeEmail(),
    validate
];

// User Management Validations (Admin creating accounts)
const createUserValidation = [
    body('name', 'Name is required').not().isEmpty().trim().escape(),
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
    body('password', 'Password should be at least 6 characters').isLength({ min: 6 }),
    body('role', 'Valid role is required').isIn(['teacher', 'parent']),
    body('phone').optional().trim().escape(),
    body('childName').optional().trim().escape(),
    body('assignedClass').custom((value, { req }) => {
        if (req.body.role === 'teacher' && !value) {
            throw new Error('Teachers must be assigned to a sector');
        }
        return true;
    }),
    validate
];

module.exports = {
    registerValidation,
    loginValidation,
    addStudentValidation,
    createUserValidation
};
