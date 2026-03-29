const SchoolInfo = require('../models/SchoolInfo');

// @desc    Get school information
// @route   GET /api/school-info
// @access  Public
const getSchoolInfo = async (req, res) => {
    try {
        let info = await SchoolInfo.findOne();
        
        // If it doesn't exist, create a default one
        if (!info) {
            info = await SchoolInfo.create({
                content: 'Welcome to Hopperz N Jumperz! This is the default about section. Admins can update this content from the Admin Dashboard.'
            });
        }
        res.json(info);
    } catch (error) {
        console.error('Error fetching school info:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update school information
// @route   PUT /api/school-info
// @access  Private/Admin
const updateSchoolInfo = async (req, res) => {
    try {
        const { content } = req.body;
        
        let info = await SchoolInfo.findOne();
        
        if (info) {
            info.content = content;
            info.lastUpdated = Date.now();
            info.updatedBy = req.user._id; // Assuming auth middleware attaches user
            await info.save();
        } else {
             info = await SchoolInfo.create({
                content,
                updatedBy: req.user._id
            });
        }
        
        res.json(info);
    } catch (error) {
        console.error('Error updating school info:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getSchoolInfo,
    updateSchoolInfo
};
