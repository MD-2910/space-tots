const TeacherAttendance = require('../models/TeacherAttendance');
const User = require('../models/User');

// Mark teacher attendance
exports.markTeacherAttendance = async (req, res, next) => {
    const { attendanceData } = req.body; // Array of { teacherId, date, status }

    try {
        const operations = attendanceData.map(record => ({
            updateOne: {
                filter: { teacherId: record.teacherId, date: record.date },
                update: {
                    $set: {
                        status: record.status,
                        markedBy: req.user.id
                    }
                },
                upsert: true
            }
        }));

        await TeacherAttendance.bulkWrite(operations);
        res.json({ message: 'Teacher attendance updated successfully' });
    } catch (err) {
        next(err);
    }
};

// Get teacher attendance summary for a specific date
exports.getTeacherAttendanceByDate = async (req, res, next) => {
    const { date } = req.query;

    try {
        const teachers = await User.find({ role: 'teacher' }).select('name email');
        const records = await TeacherAttendance.find({ date });

        const result = teachers.map(teacher => {
            const record = records.find(r => r.teacherId.toString() === teacher._id.toString());
            return {
                _id: teacher._id,
                name: teacher.name,
                email: teacher.email,
                status: record ? record.status : 'Present' // Default to present if not marked
            };
        });

        res.json(result);
    } catch (err) {
        next(err);
    }
};

// Get monthly summary for teachers
exports.getTeacherMonthlySummary = async (req, res, next) => {
    const { month, year } = req.query;
    const startDate = `${year}-${month}-01`;
    const endDate = `${year}-${month}-31`;

    try {
        const summary = await TeacherAttendance.aggregate([
            {
                $match: {
                    date: { $gte: startDate, $lte: endDate }
                }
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
