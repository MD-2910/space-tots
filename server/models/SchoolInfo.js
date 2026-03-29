const mongoose = require('mongoose');

const schoolInfoSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        default: 'Welcome to Hopperz N Jumperz! This is the default about section. Admins can update this content from the Admin Dashboard.'
    },
    lastUpdated: {
        type: Date,
        default: Date.now
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, { timestamps: true });

module.exports = mongoose.model('SchoolInfo', schoolInfoSchema);
