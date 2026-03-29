const Student = require('../models/Student');

// Add a new student (Admin or Teacher)
exports.addStudent = async (req, res, next) => {
    const { name, age, className, admissionNumber, parentEmail } = req.body;
    const User = require('../models/User');

    try {
        // Find parent by email
        const parent = await User.findOne({ email: parentEmail, role: 'parent' });
        if (!parent) {
            return res.status(404).json({ message: 'Parent not found. Please register the parent first.' });
        }

        const student = new Student({
            name,
            age,
            className,
            admissionNumber,
            parentId: parent._id
        });

        await student.save();
        res.status(201).json(student);
    } catch (err) {
        next(err);
    }
};

// Fetch all students
exports.getAllStudents = async (req, res, next) => {
    try {
        let filter = {};
        if (req.user.role === 'teacher') {
            filter.className = req.user.assignedClass;
        }

        const students = await Student.find(filter).populate('parentId', 'name email');
        res.json(students);
    } catch (err) {
        next(err);
    }
};

// Fetch students for a specific parent
exports.getMyStudents = async (req, res, next) => {
    try {
        const students = await Student.find({ parentId: req.user.id });
        res.json(students);
    } catch (err) {
        next(err);
    }
};
// Delete a student
exports.deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: 'Student removed from the registry' });
    } catch (err) {
        next(err);
    }
};

// Update student fees (Admin specific)
exports.updateFees = async (req, res, next) => {
    try {
        const { totalFees, paidFees, feeReminderDate } = req.body;
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });

        if (totalFees !== undefined) student.totalFees = totalFees;
        if (paidFees !== undefined) student.paidFees = paidFees;
        if (feeReminderDate !== undefined) student.feeReminderDate = feeReminderDate;

        await student.save();
        res.json(student);
    } catch (err) {
        next(err);
    }
};
