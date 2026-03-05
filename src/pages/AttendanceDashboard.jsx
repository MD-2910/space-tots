import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { BarChart3, TrendingUp, UserX, UserCheck } from 'lucide-react';
import api from '../utils/api';

const AttendanceDashboard = () => {
    const [summary, setSummary] = useState([]);
    const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM

    const fetchSummary = async () => {
        const [year, month] = selectedMonth.split('-');
        try {
            const data = await api(`/attendance/summary?year=${year}&month=${month}`);
            setSummary(data);
        } catch (err) {
            console.error('Error fetching summary:', err);
        }
    };

    useEffect(() => {
        fetchSummary();
    }, [selectedMonth]);

    const presentCount = summary.find(s => s._id === 'Present')?.count || 0;
    const absentCount = summary.find(s => s._id === 'Absent')?.count || 0;
    const total = presentCount + absentCount;
    const rate = total > 0 ? ((presentCount / total) * 100).toFixed(1) : 0;

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <span className="bg-space-accent p-2 rounded-lg"><BarChart3 className="text-white" size={32} /></span>
                Mission Statistics
            </h1>

            <div className="flex gap-4 mb-8">
                <input
                    type="month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="bg-space-dark/50 border border-white/10 rounded-lg px-4 py-2 text-white"
                />
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="glass-panel p-6 flex items-center gap-4">
                    <div className="p-4 bg-green-500/20 rounded-full text-green-400">
                        <UserCheck size={32} />
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm">Total Presents</p>
                        <h3 className="text-3xl font-bold">{presentCount}</h3>
                    </div>
                </div>
                <div className="glass-panel p-6 flex items-center gap-4">
                    <div className="p-4 bg-red-500/20 rounded-full text-red-400">
                        <UserX size={32} />
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm">Total Absents</p>
                        <h3 className="text-3xl font-bold">{absentCount}</h3>
                    </div>
                </div>
                <div className="glass-panel p-6 flex items-center gap-4">
                    <div className="p-4 bg-space-accent/20 rounded-full text-space-accent">
                        <TrendingUp size={32} />
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm">Attendance Rate</p>
                        <h3 className="text-3xl font-bold">{rate}%</h3>
                    </div>
                </div>
            </div>

            {/* Visual breakdown (Simple CSS chart) */}
            <div className="glass-panel p-8">
                <h3 className="text-xl font-bold mb-6">Attendance Distribution</h3>
                {total > 0 ? (
                    <div className="h-12 w-full bg-white/5 rounded-full overflow-hidden flex">
                        <div
                            style={{ width: `${(presentCount / total) * 100}%` }}
                            className="bg-green-500 h-full flex items-center justify-center text-xs font-bold"
                            title={`Present: ${presentCount}`}
                        >
                            {((presentCount / total) * 100) > 10 && 'PRESENT'}
                        </div>
                        <div
                            style={{ width: `${(absentCount / total) * 100}%` }}
                            className="bg-red-500 h-full flex items-center justify-center text-xs font-bold"
                            title={`Absent: ${absentCount}`}
                        >
                            {((absentCount / total) * 100) > 10 && 'ABSENT'}
                        </div>
                    </div>
                ) : (
                    <p className="text-center text-gray-500">No data available for this lunar cycle.</p>
                )}
            </div>
        </div>
    );
};

export default AttendanceDashboard;
