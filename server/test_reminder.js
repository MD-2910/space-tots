const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Student = require('./models/Student');
const User = require('./models/User');
const { sendFeeReminderEmail } = require('./utils/emailService');

dotenv.config();

const testReminder = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to database...');

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Find students with reminder date matching today
        const studentsToRemind = await Student.find({
            feeReminderDate: {
                $gte: today,
                $lt: tomorrow
            }
        }).populate('parentId');

        if (studentsToRemind.length === 0) {
            console.log('--- TEST FAILED ---');
            console.log('No students found with a reminder date set to TODAY.');
            console.log('Please go to the dashboard and set a "Reminder Date" to today\'s date for a student first.');
            process.exit(0);
        }

        console.log(`Found ${studentsToRemind.length} reminder(s) for today. Sending...`);

        for (const student of studentsToRemind) {
            const parent = student.parentId;
            if (parent && parent.email) {
                const balance = student.totalFees - student.paidFees;
                console.log(`Sending reminder for ${student.name} to ${parent.email}...`);
                const result = await sendFeeReminderEmail(parent.email, student.name, balance);
                if (result.success) {
                    console.log(`Successfully sent to ${parent.email}`);
                    if (result.previewUrl) {
                        console.log(`Preview URL: ${result.previewUrl}`);
                    }
                } else {
                    console.error(`Failed to send to ${parent.email}:`, result.error);
                }
            } else {
                console.log(`Skipping ${student.name}: Parent email missing.`);
            }
        }

        console.log('Test completed.');
        process.exit(0);
    } catch (error) {
        console.error('Test error:', error);
        process.exit(1);
    }
};

testReminder();
