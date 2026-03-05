const Notice = require('../models/Notice');

// Get all notices
exports.getNotices = async (req, res, next) => {
    try {
        const notices = await Notice.find().sort({ createdAt: -1 });
        res.json(notices);
    } catch (err) {
        next(err);
    }
};

// Create a notice
exports.createNotice = async (req, res, next) => {
    const { title, content, type, category } = req.body;
    try {
        // Enforce assignedClass for teachers
        const finalCategory = req.user.role === 'teacher' ? req.user.assignedClass : category;

        const notice = new Notice({
            title,
            content,
            type,
            category: finalCategory,
            author: req.user.id,
            date: new Date().toISOString().split('T')[0]
        });
        await notice.save();
        res.status(201).json(notice);
    } catch (err) {
        next(err);
    }
};

// Delete a notice
exports.deleteNotice = async (req, res, next) => {
    try {
        const notice = await Notice.findById(req.params.id);
        if (!notice) return res.status(404).json({ message: 'Notice not found' });

        await Notice.findByIdAndDelete(req.params.id);
        res.json({ message: 'Notice removed' });
    } catch (err) {
        next(err);
    }
};
