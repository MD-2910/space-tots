const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    className: {
        type: String,
        required: true
    },
    admissionNumber: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    totalFees: {
        type: Number,
        default: 50000
    },
    paidFees: {
        type: Number,
        default: 0
    },
    feeReminderDate: {
        type: Date
    }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
