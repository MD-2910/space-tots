# Space Tots (Hopperz n Jumperz) 🚀

Space Tots is a comprehensive school management system designed to streamline day-to-day operations for childcare centers and preschools. From attendance tracking to fee management, it provides a robust platform for administrators, teachers, and parents.

## 🌟 Key Features

### 📋 Management Modules
- **Attendance Tracking**: Digital attendance logs for both students and teachers.
- **Student Registry**: Centralized database for student information and enrollment details.
- **User Management**: Role-based access control for Admins, Teachers, and Parents.
- **Notice Board**: Keep everyone updated with the latest school announcements.

### 💰 Financials & Billing
- **Fee Management**: Track student fees, mark payments, and monitor outstanding balances.
- **Parent Portal**: Dedicated view for parents to check their children's fee status.

### 📸 Engagement
- **Gallery**: Share and view photos of school activities and events.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) (using Mongoose)
- **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/) & [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js)
- **File Uploads**: [Multer](https://github.com/expressjs/multer)
- **Mail Services**: [Nodemailer](https://nodemailer.com/)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd space-tots
   ```

2. **Frontend Setup**
   ```bash
   npm install
   ```

3. **Backend Setup**
   ```bash
   cd server
   npm install
   ```

### Configuration

Create a `.env` file in the `server` directory with the following variables:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the Frontend (New Terminal)**
   ```bash
   # From root directory
   npm run dev
   ```

The application will be available at `http://localhost:5173` and the API at `http://localhost:5000`.

---

## 📂 Project Structure

```text
space-tots/
├── src/                # Frontend source code
│   ├── components/     # Reusable UI components
│   ├── pages/          # Individual page views
│   ├── context/        # React Context for state management
│   └── utils/          # Frontend utility functions
├── server/             # Backend source code
│   ├── controllers/    # Route controllers
│   ├── models/         # Database schemas
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth and security middleware
│   └── seed.js         # Database seeding script
├── public/             # Static assets
└── package.json        # Project metadata and dependencies
```

---

## 📝 License
This project is for internal school management. All rights reserved.
