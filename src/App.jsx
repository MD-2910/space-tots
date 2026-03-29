import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Stars from './components/Stars';
import FloatingAstronaut from './components/FloatingAstronaut';
import RequireAuth from './components/RequireAuth';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Notices from './pages/Notices';
import Gallery from './pages/Gallery';
import StudentRegistry from './pages/StudentRegistry';
import Attendance from './pages/Attendance';
import AttendanceDashboard from './pages/AttendanceDashboard';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import TeacherAttendance from './pages/TeacherAttendance';
import ParentFees from './pages/ParentFees';
import About from './pages/About';

import { DataProvider } from './context/DataContext';

function App() {
  console.log('🚀 App component rendering...');
  return (
    <AuthProvider>
      <DataProvider>
        <Stars />
        <FloatingAstronaut />
        <Router>
          <Routes>
            {/* Public Routes - No Layout (No Navbar) */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Root Redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Protected Routes - With Layout (Navbar) */}
            <Route element={<RequireAuth><Layout /></RequireAuth>}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/notices" element={<Notices />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/registry" element={<StudentRegistry />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/dashboard-stats" element={<AttendanceDashboard />} />
              <Route path="/fees" element={<ParentFees />} />
              <Route path="/about" element={<About />} />

              {/* Admin Specific Routes */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<UserManagement />} />
              <Route path="/admin/attendance" element={<TeacherAttendance />} />
            </Route>
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
