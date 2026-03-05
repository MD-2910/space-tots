import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { CalendarCheck, UserCheck, XCircle, Save } from 'lucide-react';

const Attendance = () => {
    const { user } = useAuth();
    const { students, getAttendance, saveAttendance, CLASSES, fetchStudents } = useData();
    const [selectedClass, setSelectedClass] = useState(
        user?.role === 'teacher' ? user.assignedClass : 'nursery'
    );
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    const isAdmin = user?.role === 'admin';
    const isParent = user?.role === 'parent';
    const isReadOnly = user?.role !== 'admin' && user?.role !== 'teacher';

    // Derived state
    const classStudents = isParent ? students : students.filter(s => s.className === selectedClass);


    // Local state for editing attendance before saving
    // Initialize with existing data OR default to 'present' for ease (or null for unmarked)
    const [attendanceMap, setAttendanceMap] = useState({});

    // Effect to update local state when selection changes
    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchAttendance = async () => {
        const data = await getAttendance(selectedDate, selectedClass);
        setAttendanceMap(data.records || {});
    };

    useEffect(() => {
        fetchAttendance();
    }, [selectedClass, selectedDate]);

    const toggleStatus = (studentId) => {
        setAttendanceMap(prev => {
            const current = prev[studentId];
            return { ...prev, [studentId]: current === 'absent' ? 'present' : 'absent' };
        });
    };

    const handleSave = async () => {
        const finalMap = { ...attendanceMap };
        classStudents.forEach(s => {
            if (!finalMap[s._id]) finalMap[s._id] = 'present';
        });

        const res = await saveAttendance({
            classId: selectedClass,
            date: selectedDate,
            records: finalMap
        });

        if (res.success) {
            alert('Attendance saved successfully!');
        } else {
            alert('Failed to save attendance: ' + res.message);
        }
    };


    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <span className="bg-space-accent p-2 rounded-lg"><CalendarCheck className="text-white" size={32} /></span>
                {isParent ? "My Cadet's Status" : "Mission Roll Call"}
            </h1>

            <div className="glass-panel p-6 mb-8">
                <div className="flex flex-wrap gap-4 items-end mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Select Date</label>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                        />
                    </div>
                </div>
                {!isParent && user?.role !== 'teacher' && (
                    <div>
                        <label className="block text-sm font-medium mb-1">Select Squad (Class)</label>
                        <select
                            className="bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white min-w-[150px]"
                            value={selectedClass}
                            onChange={(e) => setSelectedClass(e.target.value)}
                        >
                            {CLASSES.map(cls => (
                                <option key={cls.id} value={cls.id}>{cls.name}</option>
                            ))}
                        </select>
                    </div>
                )}
                {user?.role === 'teacher' && (
                    <div>
                        <label className="block text-sm font-medium mb-1">Your Assigned Squad</label>
                        <div className="bg-space-dark/50 border border-blue-500/30 rounded-lg px-4 py-2 text-blue-400 font-bold">
                            {CLASSES.find(c => c.id === user.assignedClass)?.name || user.assignedClass}
                        </div>
                    </div>
                )}
            </div>

            {classStudents.length === 0 ? (
                <div className="text-center py-10 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-gray-400">{isParent ? "No cadets found linked to your account." : "No students registered in this class yet."}</p>
                    {isAdmin && (
                        <p className="text-sm mt-2 text-space-accent">Go to Registry to add students.</p>
                    )}
                </div>
            ) : (
                <div className="grid gap-3">
                    {classStudents.map(student => {
                        const status = attendanceMap[student._id] || 'present'; // Default visualization
                        const isAbsent = status === 'absent';

                        return (
                            <div
                                key={student._id}
                                className={`flex justify-between items-center p-4 rounded-lg border transition-all ${isAbsent
                                    ? 'bg-red-900/20 border-red-500/30'
                                    : 'bg-green-900/10 border-green-500/20'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${isAbsent ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
                                        }`}>
                                        {student.admissionNumber}
                                    </div>
                                    <span className="font-bold text-lg">{student.name}</span>
                                </div>

                                {isReadOnly ? (
                                    <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${isAbsent ? 'text-red-400 bg-red-900/20' : 'text-green-400 bg-green-900/20'
                                        }`}>
                                        {status}
                                    </span>
                                ) : (
                                    <button
                                        onClick={() => toggleStatus(student._id)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-all ${isAbsent
                                            ? 'bg-red-500 hover:bg-red-600 text-white'
                                            : 'bg-space-dark/50 hover:bg-green-600 text-green-400 hover:text-white border border-green-500/30 hover:border-transparent'
                                            }`}
                                    >
                                        {isAbsent ? (
                                            <><XCircle size={18} /> Absent</>
                                        ) : (
                                            <><UserCheck size={18} /> Present</>
                                        )}
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {!isReadOnly && classStudents.length > 0 && (
                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleSave}
                        className="bg-space-accent hover:opacity-90 px-6 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
                    >
                        <Save size={20} /> Save Roll Call
                    </button>
                </div>
            )}
        </div>
    );
};

export default Attendance;
