const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.use(authMiddleware);

// Teachers can mark attendance
router.post('/mark', roleMiddleware(['teacher', 'admin']), attendanceController.markAttendance);

// View attendance by date (Teachers/Admin/Parents)
router.get('/daily', roleMiddleware(['teacher', 'admin', 'parent']), attendanceController.getAttendanceByDate);

// View attendance for a student (Parent/Teacher/Admin)
router.get('/student/:studentId', attendanceController.getStudentAttendance);

// Dashbord summary (Admin, Teacher, Parent)
router.get('/summary', roleMiddleware(['admin', 'teacher', 'parent']), attendanceController.getMonthlySummary);

module.exports = router;
