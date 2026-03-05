const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const { addStudentValidation } = require('../utils/validators');

router.use(authMiddleware);

// Admin or Teacher can add students
router.post('/', roleMiddleware(['admin', 'teacher']), addStudentValidation, studentController.addStudent);

// Admin or Teacher can view all students
router.get('/', roleMiddleware(['admin', 'teacher']), studentController.getAllStudents);

// Parents can view their students
router.get('/my', roleMiddleware(['parent']), studentController.getMyStudents);

// Admin or Teacher can remove students
router.delete('/:id', roleMiddleware(['admin', 'teacher']), studentController.deleteStudent);

// Admin can update fees
router.put('/:id/fees', roleMiddleware(['admin']), studentController.updateFees);

module.exports = router;
