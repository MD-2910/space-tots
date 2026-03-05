const express = require('express');
const router = express.Router();
const teacherAttendanceController = require('../controllers/teacherAttendanceController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// All teacher attendance routes restricted to Admin
router.use(authMiddleware, roleMiddleware(['admin']));

router.post('/mark', teacherAttendanceController.markTeacherAttendance);
router.get('/date', teacherAttendanceController.getTeacherAttendanceByDate);
router.get('/summary', teacherAttendanceController.getTeacherMonthlySummary);

module.exports = router;
