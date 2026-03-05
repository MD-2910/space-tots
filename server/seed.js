const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const Gallery = require('./models/Gallery');
const Notice = require('./models/Notice');

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        // --- Admin ---
        const existingAdmin = await User.findOne({ role: 'admin' });
        if (!existingAdmin) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);
            const admin = new User({
                name: 'Super Admin',
                email: 'admin@hnj.com',
                password: hashedPassword,
                role: 'admin'
            });
            await admin.save();
            console.log('Admin user created successfully!');
        } else {
            console.log('Admin already exists:', existingAdmin.email);
        }

        const adminUser = await User.findOne({ role: 'admin' });

        // --- Notices ---
        console.log('Clearing old notices...');
        await Notice.deleteMany({});
        await Notice.create([
            {
                title: 'Welcome to Hopperz N Jumperz!',
                content: 'Prepare for a cosmic journey in the new academic year.',
                date: new Date().toLocaleDateString(),
                author: adminUser._id
            },
            {
                title: 'Mission Update: Rocket Launch Day',
                content: 'Join us this Friday for our annual science project launch!',
                date: new Date().toLocaleDateString(),
                author: adminUser._id
            }
        ]);
        console.log('Sample HNJ notices created');

        // --- Gallery ---
        console.log('Clearing old gallery...');
        await Gallery.deleteMany({});
        await Gallery.create([
            {
                url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad',
                caption: 'Explorers in the Science Lab',
                author: adminUser._id
            },
            {
                url: 'https://images.unsplash.com/photo-1502086223501-7ea24ecb40a3',
                caption: 'Stargazing Night Event',
                author: adminUser._id
            }
        ]);
        console.log('Sample HNJ gallery items created');

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (err) {
        console.error('Error seeding data:', err);
        process.exit(1);
    }
};

seedAdmin();
