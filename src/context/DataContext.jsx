import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const DataContext = createContext(null);

export const CLASSES = [
    { id: 'toddlers', name: 'Shinny Star_Toddler' },
    { id: 'nursery', name: 'Robo Rockets_Nursery' },
    { id: 'junior-kg', name: 'Planets_Jr Kg' },
    { id: 'senior-kg', name: 'Universe_Sr Kg' }
];

export const DataProvider = ({ children }) => {
    const { user } = useAuth();
    // --- State ---
    const [students, setStudents] = useState([]);
    const [attendance, setAttendance] = useState([]);

    const [notices, setNotices] = useState([]);
    const [gallery, setGallery] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [users, setUsers] = useState([]);
    const [schoolInfo, setSchoolInfo] = useState(null);

    // --- Data Fetching ---
    const fetchStudents = async () => {
        if (!user) return;
        try {
            const endpoint = user.role === 'parent' ? '/students/my' : '/students';
            const data = await api(endpoint);
            setStudents(data);
        } catch (err) {
            console.error('Error fetching students:', err);
        }
    };

    const fetchNotices = async () => {
        if (!user) return;
        try {
            const data = await api('/notices');
            setNotices(data);
        } catch (err) {
            console.error('Error fetching notices:', err);
        }
    };

    const fetchGallery = async () => {
        if (!user) return;
        try {
            const data = await api('/gallery');
            setGallery(data);
        } catch (err) {
            console.error('Error fetching gallery:', err);
        }
    };

    const fetchUsers = async () => {
        if (!user || (user.role !== 'admin' && user.role !== 'teacher')) return;
        try {
            const data = await api('/users');
            setUsers(data);
            setTeachers(data.filter(u => u.role === 'teacher'));
        } catch (err) {
            console.error('Error fetching users:', err);
        }
    };

    const fetchSchoolInfo = async () => {
        try {
            const data = await api('/school-info');
            setSchoolInfo(data);
        } catch (err) {
            console.error('Error fetching school info:', err);
        }
    };

    useEffect(() => {
        fetchStudents();
        fetchNotices();
        fetchGallery();
        fetchUsers();
        fetchSchoolInfo();
    }, [user]);

    // --- Actions ---

    // Users (Admin Only)
    const addUser = async (userData) => {
        try {
            const res = await api('/users', {
                method: 'POST',
                body: JSON.stringify(userData),
            });
            fetchUsers();
            return { success: true, previewUrl: res.previewUrl };
        } catch (err) {
            return { success: false, message: err.message };
        }
    };

    const deleteUser = async (id) => {
        try {
            await api(`/users/${id}`, { method: 'DELETE' });
            fetchUsers();
            return { success: true };
        } catch (err) {
            return { success: false, message: err.message };
        }
    };

    // Students
    const addStudent = async (student) => {
        try {
            await api('/students', {
                method: 'POST',
                body: JSON.stringify({
                    name: student.name,
                    age: student.age || 5,
                    className: student.classId,
                    admissionNumber: student.rollNo,
                    parentEmail: student.parentEmail || 'parent@gmail.com'
                }),
            });
            fetchStudents();
            return { success: true };
        } catch (err) {
            console.error('Error adding student:', err);
            return { success: false, message: err.message };
        }
    };

    const deleteStudent = async (id) => {
        try {
            await api(`/students/${id}`, { method: 'DELETE' });
            fetchStudents();
            return { success: true };
        } catch (err) {
            console.error('Error deleting student:', err);
            return { success: false, message: err.message };
        }
    };

    const updateStudentFees = async (id, totalFees, paidFees, feeReminderDate) => {
        try {
            await api(`/students/${id}/fees`, {
                method: 'PUT',
                body: JSON.stringify({ totalFees, paidFees, feeReminderDate }),
            });
            fetchStudents();
            return { success: true };
        } catch (err) {
            console.error('Error updating student fees:', err);
            return { success: false, message: err.message };
        }
    };

    // Notices
    const addNotice = async (notice) => {
        try {
            await api('/notices', {
                method: 'POST',
                body: JSON.stringify(notice),
            });
            fetchNotices();
            return { success: true };
        } catch (err) {
            return { success: false, message: err.message };
        }
    };

    const deleteNotice = async (id) => {
        try {
            await api(`/notices/${id}`, { method: 'DELETE' });
            fetchNotices();
        } catch (err) {
            console.error('Error deleting notice:', err);
        }
    };

    // Gallery
    const addPhoto = async (photoData) => {
        try {
            // Determine if we're sending FormData or JSON
            const isFormData = photoData instanceof FormData;

            const options = {
                method: 'POST',
            };

            if (isFormData) {
                options.body = photoData;
                // Important: Don't set Content-Type header for FormData, 
                // the browser will do it and add the boundary.
                options.headers = {};
            } else {
                options.body = JSON.stringify(photoData);
                options.headers = { 'Content-Type': 'application/json' };
            }

            const newPhoto = await api('/gallery', options);
            setGallery(prev => [newPhoto, ...prev]);
            return newPhoto;
        } catch (err) {
            console.error('Failed to add photo', err);
        }
    };

    const deletePhoto = async (id) => {
        try {
            await api(`/gallery/${id}`, { method: 'DELETE' });
            fetchGallery();
        } catch (err) {
            console.error('Error deleting photo:', err);
        }
    };

    // Attendance
    const getAttendance = async (date, className) => {
        try {
            const data = await api(`/attendance/daily?date=${date}&className=${className}`);
            // Transform array of records into a map { studentId: status }
            const recordsMap = {};
            data.forEach(rec => {
                recordsMap[rec.studentId] = rec.status.toLowerCase();
            });
            return { records: recordsMap };
        } catch (err) {
            console.error('Error fetching attendance:', err);
            return { records: {} };
        }
    };

    const saveAttendance = async (record) => {
        const attendanceData = Object.entries(record.records).map(([studentId, status]) => ({
            studentId,
            date: record.date,
            status: status.charAt(0).toUpperCase() + status.slice(1)
        }));

        try {
            await api('/attendance/mark', {
                method: 'POST',
                body: JSON.stringify({ attendanceData }),
            });
            return { success: true };
        } catch (err) {
            console.error('Error saving attendance:', err);
            return { success: false, message: err.message };
        }
    };

    const saveTeacherAttendance = async (record) => {
        const attendanceData = Object.entries(record.records).map(([teacherId, status]) => ({
            teacherId,
            date: record.date,
            status: status.charAt(0).toUpperCase() + status.slice(1)
        }));

        try {
            await api('/teacher-attendance/mark', {
                method: 'POST',
                body: JSON.stringify({ attendanceData }),
            });
            return { success: true };
        } catch (err) {
            return { success: false, message: err.message };
        }
    };

    const getTeacherAttendance = async (date) => {
        try {
            return await api(`/teacher-attendance/date?date=${date}`);
        } catch (err) {
            console.error('Error fetching teacher attendance:', err);
            return [];
        }
    };

    const updateSchoolInfo = async (content) => {
        try {
            const newInfo = await api('/school-info', {
                method: 'PUT',
                body: JSON.stringify({ content })
            });
            setSchoolInfo(newInfo);
            return { success: true };
        } catch (err) {
            console.error('Error updating school info:', err);
            return { success: false, message: err.message };
        }
    };

    return (
        <DataContext.Provider value={{
            students, addStudent, deleteStudent, updateStudentFees,
            notices, addNotice, deleteNotice,
            gallery, addPhoto, deletePhoto,
            users, addUser, deleteUser, fetchUsers,
            teachers, saveTeacherAttendance, getTeacherAttendance,
            attendance, saveAttendance, getAttendance,
            schoolInfo, fetchSchoolInfo, updateSchoolInfo,
            fetchNotices, fetchGallery, fetchStudents,
            CLASSES
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);

