const mongoose = require('mongoose');
const Notice = require('./models/Notice');
const Gallery = require('./models/Gallery');
const dotenv = require('dotenv');

dotenv.config();

const checkCounts = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const noticeCount = await Notice.countDocuments();
        const galleryCount = await Gallery.countDocuments();

        console.log('--- DATABASE STATUS ---');
        console.log('Notices:', noticeCount);
        console.log('Gallery Items:', galleryCount);

        if (noticeCount > 0) {
            const latestNotice = await Notice.findOne().sort({ createdAt: -1 });
            console.log('Latest Notice:', JSON.stringify(latestNotice, null, 2));
        }

        if (galleryCount > 0) {
            const latestGallery = await Gallery.findOne().sort({ createdAt: -1 });
            console.log('Latest Gallery:', JSON.stringify(latestGallery, null, 2));
        }

        console.log('-----------------------');
        process.exit();
    } catch (err) {
        console.error('Error checking counts:', err);
        process.exit(1);
    }
};

checkCounts();
