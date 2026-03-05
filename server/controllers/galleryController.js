const Gallery = require('../models/Gallery');

// Get all photos
exports.getPhotos = async (req, res, next) => {
    try {
        const photos = await Gallery.find().sort({ createdAt: -1 });
        res.json(photos);
    } catch (err) {
        next(err);
    }
};

// Add a photo
exports.addPhoto = async (req, res, next) => {
    const { caption, category } = req.body;
    let { url } = req.body;

    try {
        // If file uploaded, use the server path
        if (req.file) {
            url = `/uploads/${req.file.filename}`;
        }

        // Enforce assignedClass for teachers
        const finalCategory = req.user.role === 'teacher' ? req.user.assignedClass : category;

        const photo = new Gallery({
            url,
            caption,
            category: finalCategory,
            author: req.user.id
        });
        await photo.save();
        res.status(201).json(photo);
    } catch (err) {
        next(err);
    }
};

// Delete a photo
exports.deletePhoto = async (req, res, next) => {
    try {
        const photo = await Gallery.findById(req.params.id);
        if (!photo) return res.status(404).json({ message: 'Photo not found' });

        await Gallery.findByIdAndDelete(req.params.id);
        res.json({ message: 'Photo removed' });
    } catch (err) {
        next(err);
    }
};
