import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { CalendarCheck, UserCheck, XCircle, Save, Search } from 'lucide-react';

const TeacherAttendance = () => {
    const { getTeacherAttendance, saveTeacherAttendance } = useData();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceList, setAttendanceList] = useState([]);
    const [attendanceMap, setAttendanceMap] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const fetchAttendance = async () => {
        setIsLoading(true);
        const data = await getTeacherAttendance(selectedDate);
        setAttendanceList(data);
        const map = {};
        data.forEach(t => map[t._id] = t.status.toLowerCase());
        setAttendanceMap(map);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchAttendance();
    }, [selectedDate]);

    const toggleStatus = (id) => {
        setAttendanceMap(prev => ({
            ...prev,
            [id]: prev[id].toLowerCase() === 'absent' ? 'present' : 'absent'
        }));
    };

    const handleSave = async () => {
        const res = await saveTeacherAttendance({
            date: selectedDate,
            records: attendanceMap
        });
        if (res.success) alert('Teacher roll call saved successfully!');
        else alert('Failed to save: ' + res.message);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <span className="bg-green-500 p-2 rounded-lg"><CalendarCheck className="text-white" size={32} /></span>
                Staff Roll Call
            </h1>

            <div className="glass-panel p-8">
                <div className="flex flex-wrap gap-4 items-end mb-8">
                    <div className="flex-1 min-w-[250px]">
                        <label className="block text-sm font-medium mb-1 ml-1 text-gray-400 uppercase tracking-wider">Mission Date</label>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="w-full bg-space-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-green-400 transition-all font-bold"
                        />
                    </div>
                    <button
                        onClick={fetchAttendance}
                        className="bg-white/5 hover:bg-white/10 p-4 rounded-xl text-gray-300 transition-all"
                        title="Refresh List"
                    >
                        <Search size={20} />
                    </button>
                </div>

                {isLoading ? (
                    <div className="py-20 text-center text-gray-400 animate-pulse">Scanning life forms...</div>
                ) : attendanceList.length === 0 ? (
                    <div className="py-20 text-center bg-white/5 rounded-2xl border border-dashed border-white/10">
                        <p className="text-gray-400">No teaching staff enlisted in the fleet yet.</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {attendanceList.map(teacher => {
                            const status = attendanceMap[teacher._id];
                            const isAbsent = status === 'absent';

                            return (
                                <div
                                    key={teacher._id}
                                    className={`flex justify-between items-center p-5 rounded-2xl border transition-all ${isAbsent
                                            ? 'bg-red-500/10 border-red-500/30'
                                            : 'bg-green-500/5 border-green-500/20'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-xl ${isAbsent ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                            <UserCheck size={24} />
                                        </div>
                                        <div>
                                            <span className="font-bold text-xl block">{teacher.name}</span>
                                            <span className="text-xs text-gray-500 uppercase tracking-tighter">{teacher.email}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => toggleStatus(teacher._id)}
                                        className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all shadow-lg ${isAbsent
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
                                </div>
                            );
                        })}
                    </div>
                )}

                {attendanceList.length > 0 && (
                    <div className="mt-10 flex justify-end">
                        <button
                            onClick={handleSave}
                            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:scale-105 transition-all"
                        >
                            <Save size={20} /> Finalize Roll Call
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TeacherAttendance;
