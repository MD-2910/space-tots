const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        index: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'teacher', 'parent'],
        default: 'parent'
    },
    phone: {
        type: String
    },
    childName: {
        type: String
    },
    assignedClass: {
        type: String // Required only for teachers
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
