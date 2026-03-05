const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');
dotenv.config();
async function run() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const users = await User.find({}, 'name email role');
        console.log(JSON.stringify(users, null, 2));
        process.exit();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
run();
