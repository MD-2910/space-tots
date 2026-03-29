const cron = require('node-cron');
const Student = require('../models/Student');
const User = require('../models/User');
const { sendFeeReminderEmail } = require('./emailService');

/**
 * Scheduled task to check for fee payment reminders.
 * Runs every day at 9:00 AM.
 */
const initReminderCron = () => {
    // Schedule: Minute Hour DayOfMonth Month DayOfWeek
    // '0 9 * * *' = Every day at 9:00 AM
    cron.schedule('0 9 * * *', async () => {
        console.log('[CRON] Running daily fee payment reminder check...');
        
        try {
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
                console.log('[CRON] No fee reminders scheduled for today.');
                return;
            }

            console.log(`[CRON] Found ${studentsToRemind.length} reminders to send.`);

            for (const student of studentsToRemind) {
                const parent = student.parentId;
                
                if (parent && parent.email) {
                    const balance = student.totalFees - student.paidFees;
                    // Sending automatic email reminder
                    await sendFeeReminderEmail(parent.email, student.name, balance);
                } else {
                    console.warn(`[CRON] Could not send reminder for ${student.name}: Parent email address missing.`);
                }
            }
        } catch (error) {
            console.error('[CRON ERROR] Failed to process fee reminders:', error);
        }
    });

    console.log('[CRON] Fee Reminder scheduler initialized.');
};

module.exports = initReminderCron;
