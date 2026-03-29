import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Trash2, Rocket, IndianRupee, Plus, X } from 'lucide-react';

const StudentRegistry = () => {
    const { user } = useAuth(); // Need auth for role check
    const { students, addStudent, deleteStudent, CLASSES, users, fetchUsers, fetchStudents } = useData();
    const [name, setName] = useState('');
    const [rollNo, setRollNo] = useState('');
    const [classId, setClassId] = useState(
        user?.role === 'teacher' ? user.assignedClass : 'nursery'
    );

    const [parentEmail, setParentEmail] = useState('');

    const [message, setMessage] = useState({ text: '', type: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fee Management State
    const [managingFeesFor, setManagingFeesFor] = useState(null);
    const [editTotalFees, setEditTotalFees] = useState(0);
    const [editPaidFees, setEditPaidFees] = useState(0);
    const [editReminderDate, setEditReminderDate] = useState('');

    const { updateStudentFees } = useData();

    useEffect(() => {
        fetchUsers();
        fetchStudents();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !rollNo || !parentEmail) return;

        setIsSubmitting(true);
        setMessage({ text: '', type: '' });

        const res = await addStudent({ name, rollNo, classId, parentEmail });

        if (res.success) {
            setMessage({ text: 'Cadet registered successfully!', type: 'success' });
            setName('');
            setRollNo('');
            setParentEmail('');
            // Clear message after delay
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        } else {
            setMessage({ text: res.message || 'Failed to enlist cadet.', type: 'error' });
        }
        setIsSubmitting(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to dismiss this cadet from the registry?')) {
            const res = await deleteStudent(id);
            if (!res.success) {
                alert('Failed to dismiss cadet: ' + res.message);
            }
        }
    };

    const openFeeModal = (student) => {
        setManagingFeesFor(student);
        setEditTotalFees(student.totalFees || 50000);
        setEditPaidFees(student.paidFees || 0);
        setEditReminderDate(student.feeReminderDate ? new Date(student.feeReminderDate).toISOString().split('T')[0] : '');
    };

    const handleFeeSubmit = async (e) => {
        e.preventDefault();
        const res = await updateStudentFees(managingFeesFor._id, Number(editTotalFees), Number(editPaidFees), editReminderDate);
        if (res.success) {
            alert('Fees updated successfully!');
            setManagingFeesFor(null);
        } else {
            alert('Failed to update fees: ' + res.message);
        }
    };

    return (
        <div className="max-w-4xl mx-auto relative">
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <span className="bg-space-accent p-2 rounded-lg"><UserPlus className="text-white" size={32} /></span>
                Cadet Registry
            </h1>

            {/* Registration Form */}
            <div className="glass-panel p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">New Cadet Registration</h3>

                {message.text && (
                    <div className={`p-3 rounded-lg mb-6 text-sm text-center ${message.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid md:grid-cols-5 gap-4 items-end">
                    <div className="md:col-span-1">
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500"
                            placeholder="Zoya Khan"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Roll No</label>
                        <input
                            type="text"
                            className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500"
                            placeholder="A-101"
                            value={rollNo}
                            onChange={(e) => setRollNo(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Assigned Class</label>
                        {user?.role === 'teacher' ? (
                            <div className="w-full bg-space-dark/50 border border-blue-500/30 rounded-lg px-3 py-2 text-blue-400 font-bold">
                                {CLASSES.find(c => c.id === user.assignedClass)?.name || user.assignedClass}
                            </div>
                        ) : (
                            <select
                                className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                                value={classId}
                                onChange={(e) => setClassId(e.target.value)}
                            >
                                {CLASSES.map(cls => (
                                    <option key={cls.id} value={cls.id}>{cls.name}</option>
                                ))}
                            </select>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Guardian (Parent)</label>
                        <select
                            className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                            value={parentEmail}
                            onChange={(e) => setParentEmail(e.target.value)}
                            required
                        >
                            <option value="">Select Parent</option>
                            {users.filter(u => u.role === 'parent').map(p => (
                                <option key={p._id} value={p.email}>{p.name} ({p.email})</option>
                            ))}
                        </select>
                    </div>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`bg-space-accent hover:opacity-90 py-2 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${isSubmitting ? 'opacity-50' : ''}`}
                    >
                        <Rocket size={18} className={isSubmitting ? 'animate-bounce' : ''} />
                        {isSubmitting ? 'Launching...' : 'Register'}
                    </button>
                </form>
            </div>

            {/* Student List */}
            <div className="glass-panel p-6">
                <h3 className="text-xl font-bold mb-4">Registered Cadets</h3>

                {CLASSES.map(cls => {
                    const classStudents = students.filter(s => s.className === cls.id);
                    if (classStudents.length === 0) return null;

                    return (
                        <div key={cls.id} className="mb-6 last:mb-0">
                            <h4 className="text-lg font-bold text-space-accent mb-2 border-b border-white/10 pb-1">{cls.name}</h4>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="text-gray-400 text-sm">
                                            <th className="p-2">Roll No</th>
                                            <th className="p-2">Name</th>
                                            <th className="p-2">Fees Status</th>
                                            <th className="p-2 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {classStudents.map(student => (
                                            <tr key={student._id} className="border-b border-white/5 hover:bg-white/5">
                                                <td className="p-2 font-mono text-sm">{student.admissionNumber}</td>
                                                <td className="p-2 font-bold">{student.name}</td>
                                                <td className="p-2 text-sm">
                                                    <span className="text-gray-400">Total: </span><span className="text-white">₹{student.totalFees || 50000}</span><br />
                                                    <span className="text-gray-400">Paid: </span><span className="text-green-400">₹{student.paidFees || 0}</span><br />
                                                    <span className="text-gray-400">Balance: </span><span className="text-red-400">₹{(student.totalFees || 50000) - (student.paidFees || 0)}</span>
                                                </td>
                                                <td className="p-2 text-right">
                                                    {user?.role === 'admin' && (
                                                        <button
                                                            onClick={() => openFeeModal(student)}
                                                            className="text-blue-400 hover:text-blue-300 p-1 rounded hover:bg-blue-900/20 transition-colors mr-2"
                                                            title="Manage Fees"
                                                        >
                                                            <IndianRupee size={16} />
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => handleDelete(student._id)}
                                                        className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-red-900/20 transition-colors"
                                                        title="Dismiss Cadet"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    );
                })}

                {students.length === 0 && (
                    <p className="text-center text-gray-500 py-4">No cadets registered yet. Prepare for liftoff!</p>
                )}
            </div>

            {/* Fee Management Modal */}
            {managingFeesFor && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-space-dark border border-white/10 p-6 rounded-2xl w-full max-w-md shadow-2xl relative">
                        <button
                            onClick={() => setManagingFeesFor(null)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                        >
                            <X size={24} />
                        </button>
                        <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                            <IndianRupee className="text-green-400" />
                            Manage Fees
                        </h3>
                        <p className="text-gray-400 mb-6">Updating records for cadet <strong>{managingFeesFor.name}</strong></p>

                        <form onSubmit={handleFeeSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Total Fees (₹)</label>
                                <input
                                    type="number"
                                    min="0"
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-3 text-white focus:ring-2 focus:ring-green-400 transition-all font-mono"
                                    value={editTotalFees}
                                    onChange={(e) => setEditTotalFees(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Total Paid (₹)</label>
                                <input
                                    type="number"
                                    min="0"
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-3 text-white focus:ring-2 focus:ring-green-400 transition-all font-mono"
                                    value={editPaidFees}
                                    onChange={(e) => setEditPaidFees(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 flex items-center gap-2">
                                    Reminder Date
                                    <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded uppercase tracking-wider">Email Blast</span>
                                </label>
                                <input
                                    type="date"
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-3 text-white focus:ring-2 focus:ring-blue-400 transition-all font-sans"
                                    value={editReminderDate}
                                    onChange={(e) => setEditReminderDate(e.target.value)}
                                />
                                <p className="text-[10px] text-gray-500 mt-1 italic">An automatic email will be sent on this date to the parent</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-lg flex justify-between items-center mt-6">
                                <span className="text-gray-400">Balance Due:</span>
                                <span className="text-xl font-bold text-red-400 font-mono">
                                    ₹{Math.max(0, editTotalFees - editPaidFees)}
                                </span>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)] mt-4"
                            >
                                Save Records
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentRegistry;
