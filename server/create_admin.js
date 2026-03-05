const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const email = 'admin@hnj.com';
        const password = 'admin123';
        const hashedPassword = await bcrypt.hash(password, 10);

        // Delete existing if any (to be safe/clean)
        await User.deleteOne({ email });

        const admin = new User({
            name: 'Super Admin',
            email,
            password: hashedPassword,
            role: 'admin',
            phone: '1234567890'
        });

        await admin.save();
        console.log(`Admin created: ${email} / ${password}`);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

createAdmin();
