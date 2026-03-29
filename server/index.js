const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const hpp = require('hpp');
const initReminderCron = require('./utils/reminderCron');
const path = require('path');
const errorMiddleware = require('./middleware/errorMiddleware');

dotenv.config();

// Validate Environment Variables
const requiredEnv = ['MONGODB_URI', 'JWT_SECRET', 'SMTP_USER', 'SMTP_PASS'];
const missingEnv = requiredEnv.filter(env => !process.env[env]);

if (missingEnv.length > 0) {
    console.error(`FATAL ERROR: Missing environment variables: ${missingEnv.join(', ')}`);
    process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

// Standard Middleware (CORS MUST BE FIRST)
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Serve Frontend Static Files (from Vite build)
app.use(express.static(path.join(__dirname, '../dist')));

// Logging Middleware (Debug)
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.get('/ping', (req, res) => res.send('pong'));

// Security Middleware (Hardened for Production)
app.use(helmet({
    contentSecurityPolicy: false,
}));
app.use(hpp());

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // limit each IP to 1000 requests per windowMs
    message: 'Too many requests from this IP, please try again after 15 minutes'
});
app.use('/api', limiter);


// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/teacher-attendance', require('./routes/teacherAttendanceRoutes'));
app.use('/api/notices', require('./routes/noticeRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/school-info', require('./routes/schoolInfoRoutes'));

// Catch-all route to serve the frontend (SPA support)
app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// Centralized Error Handling (Must be last)
app.use(errorMiddleware);

// Database Connection & Server Start
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to Hopperz N Jumperz MongoDB');
        initReminderCron();
        app.listen(PORT, () => {
            console.log(`Mission Control running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Database connection system failure:', err);
        process.exit(1);
    });
