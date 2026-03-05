const express = require('express');
const router = express.Router();
const noticeController = require('../controllers/noticeController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Publicly viewable by all authenticated users
router.get('/', authMiddleware, noticeController.getNotices);

// Management restricted to Admin and Teacher
router.post('/', authMiddleware, roleMiddleware(['admin', 'teacher']), noticeController.createNotice);
router.delete('/:id', authMiddleware, roleMiddleware(['admin', 'teacher']), noticeController.deleteNotice);

module.exports = router;
