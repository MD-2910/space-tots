const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// Mark attendance (Teacher only)
exports.markAttendance = async (req, res, next) => {
    const { attendanceData } = req.body;

    try {
        const operations = attendanceData.map(record => ({
            updateOne: {
                filter: { studentId: record.studentId, date: record.date },
                update: {
                    $set: {
                        status: record.status,
                        markedBy: req.user.id
                    }
                },
                upsert: true
            }
        }));

        await Attendance.bulkWrite(operations);
        res.json({ message: 'Attendance updated successfully' });
    } catch (err) {
        next(err);
    }
};

// Get attendance by date for a class
exports.getAttendanceByDate = async (req, res, next) => {
    const { date, className } = req.query;

    try {
        let studentIds;
        if (req.user.role === 'parent') {
            const myStudents = await Student.find({ parentId: req.user.id });
            studentIds = myStudents.map(s => s._id);
        } else if (req.user.role === 'teacher') {
            // Teacher can only see their assigned class
            const studentsInClass = await Student.find({ className: req.user.assignedClass });
            studentIds = studentsInClass.map(s => s._id);
        } else {
            // Admin can see any class
            const studentsInClass = await Student.find({ className });
            studentIds = studentsInClass.map(s => s._id);
        }

        const records = await Attendance.find({
            date,
            studentId: { $in: studentIds }
        });

        res.json(records);
    } catch (err) {
        next(err);
    }
};

// Get attendance for a specific student (Parent or Teacher/Admin)
exports.getStudentAttendance = async (req, res, next) => {
    const { studentId } = req.params;

    try {
        if (req.user.role === 'parent') {
            const student = await Student.findById(studentId);
            if (!student || student.parentId.toString() !== req.user.id) {
                return res.status(403).json({ message: 'Access denied' });
            }
        }

        const records = await Attendance.find({ studentId }).sort({ date: -1 });
        res.json(records);
    } catch (err) {
        next(err);
    }
};

// Get monthly summary for dashboard
exports.getMonthlySummary = async (req, res, next) => {
    const { month, year } = req.query;
    const startDate = `${year}-${month}-01`;
    const endDate = `${year}-${month}-31`;

    try {
        let matchStage = {
            date: { $gte: startDate, $lte: endDate }
        };

        if (req.user.role === 'teacher') {
            const studentsInClass = await Student.find({ className: req.user.assignedClass });
            matchStage.studentId = { $in: studentsInClass.map(s => s._id) };
        } else if (req.user.role === 'parent') {
            const myStudents = await Student.find({ parentId: req.user.id });
            matchStage.studentId = { $in: myStudents.map(s => s._id) };
        }

        const summary = await Attendance.aggregate([
            {
                $match: matchStage
            },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json(summary);
    } catch (err) {
        next(err);
    }
};
