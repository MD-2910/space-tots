import React, { useEffect, useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { IndianRupee, AlertCircle, CheckCircle2, Calendar } from 'lucide-react';

const ParentFees = () => {
    const { user } = useAuth();
    const { students, fetchStudents } = useData();

    useEffect(() => {
        fetchStudents();
    }, []);

    const myStudents = students.filter(s => s.parentId === user.id || s.parentEmail === user.email);

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <span className="bg-space-accent p-2 rounded-lg">
                    <IndianRupee className="text-white" size={32} />
                </span>
                Fee Tracking
            </h1>

            {myStudents.length === 0 ? (
                <div className="glass-panel p-8 text-center">
                    <p className="text-gray-400">Loading cadet records...</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {myStudents.map(student => {
                        const total = student.totalFees || 50000;
                        const paid = student.paidFees || 0;
                        const balance = Math.max(0, total - paid);
                        const progress = total > 0 ? (paid / total) * 100 : 0;
                        const isFullyPaid = balance === 0;

                        return (
                            <div key={student._id} className="glass-panel p-6 sm:p-8">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-white">{student.name}</h2>
                                        <p className="text-space-accent font-mono text-sm mt-1">Roll No: {student.admissionNumber} | Class: {student.className}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {isFullyPaid ? (
                                            <span className="flex items-center gap-2 text-green-400 bg-green-400/10 px-4 py-2 rounded-full font-bold">
                                                <CheckCircle2 size={20} /> Settled
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2 text-red-400 bg-red-400/10 px-4 py-2 rounded-full font-bold">
                                                <AlertCircle size={20} /> Due
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                                    <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                                        <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Total Fees</p>
                                        <p className="text-2xl font-bold font-mono">₹{total.toLocaleString()}</p>
                                    </div>
                                    <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/20">
                                        <p className="text-green-400 text-sm mb-1 uppercase tracking-wider">Amount Paid</p>
                                        <p className="text-2xl font-bold text-green-400 font-mono">₹{paid.toLocaleString()}</p>
                                    </div>
                                    <div className={`p-4 rounded-xl border ${isFullyPaid ? 'bg-black/30 border-white/5' : 'bg-red-500/10 border-red-500/20'}`}>
                                        <p className={`${isFullyPaid ? 'text-gray-400' : 'text-red-400'} text-sm mb-1 uppercase tracking-wider`}>Balance Remaining</p>
                                        <p className={`text-2xl font-bold font-mono ${isFullyPaid ? 'text-white' : 'text-red-400'}`}>₹{balance.toLocaleString()}</p>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-400">Payment Progress</span>
                                        <span className="font-bold">{progress.toFixed(0)}%</span>
                                    </div>
                                    <div className="w-full bg-white/5 rounded-full h-4 overflow-hidden border border-white/10">
                                        <div
                                            className="bg-space-accent h-4 rounded-full transition-all duration-1000"
                                            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Reminder Date */}
                                {student.feeReminderDate && !isFullyPaid && (
                                    <div className="mt-6 flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl px-4 py-3">
                                        <Calendar size={18} className="text-yellow-400 shrink-0" />
                                        <div>
                                            <p className="text-yellow-400 text-xs uppercase tracking-wider font-bold">Payment Due Date</p>
                                            <p className="text-white font-mono text-sm">
                                                {new Date(student.feeReminderDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default ParentFees;
