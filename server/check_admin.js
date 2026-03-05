const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const checkAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const admin = await User.findOne({ email: 'admin@hnj.com' });
        if (admin) {
            console.log('Admin found:', admin.email);
            console.log('Role:', admin.role);
            const isMatch = await bcrypt.compare('admin123', admin.password);
            console.log('Password match (admin123):', isMatch);
        } else {
            console.log('Admin user NOT found.');
        }
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkAdmin();
