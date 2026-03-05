const express = require('express');
const router = express.Router();
const galleryController = require('../controllers/galleryController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const upload = require('../middleware/upload');

// Publicly viewable by all authenticated users
router.get('/', authMiddleware, galleryController.getPhotos);

// Management restricted to Admin and Teacher
router.post('/', authMiddleware, roleMiddleware(['admin', 'teacher']), upload.single('image'), galleryController.addPhoto);
router.delete('/:id', authMiddleware, roleMiddleware(['admin', 'teacher']), galleryController.deletePhoto);

module.exports = router;
