require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function normalizeEmails() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const users = await User.find({});
        for (const user of users) {
            const normalizedEmail = user.email.toLowerCase().trim();
            if (user.email !== normalizedEmail) {
                user.email = normalizedEmail;
                await user.save();
                console.log(`Normalized: ${normalizedEmail}`);
            }
        }
        console.log('Normalization complete.');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

normalizeEmails();
