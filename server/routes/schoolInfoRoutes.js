const express = require('express');
const router = express.Router();
const { getSchoolInfo, updateSchoolInfo } = require('../controllers/schoolInfoController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Route: /api/school-info
router.route('/')
    .get(getSchoolInfo)
    .put(authMiddleware, roleMiddleware(['admin']), updateSchoolInfo);

module.exports = router;
