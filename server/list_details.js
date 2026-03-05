const mongoose = require('mongoose');
const Student = require('./models/Student');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const listDetails = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const students = await Student.find().populate('parentId', 'name email');
        console.log('--- STUDENT LIST ---');
        students.forEach(s => {
            console.log(`Name: ${s.name} | Class: ${s.className} | Parent: ${s.parentId ? s.parentId.email : 'MISSING'}`);
        });

        const parents = await User.find({ role: 'parent' }, 'name email');
        console.log('--- PARENT LIST ---');
        parents.forEach(p => {
            console.log(`Name: ${p.name} | Email: ${p.email}`);
        });

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

listDetails();
