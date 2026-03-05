import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { UserPlus, Trash2, Shield, User, UserCheck } from 'lucide-react';

const UserManagement = () => {
    const { users, addUser, deleteUser, CLASSES } = useData();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('teacher');
    const [phone, setPhone] = useState('');
    const [childName, setChildName] = useState('');
    const [assignedClass, setAssignedClass] = useState(CLASSES[0].id);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage({ text: '', type: '' });

        const res = await addUser({ name, email, password, role, phone, childName, assignedClass });

        if (res.success) {
            setMessage({
                text: 'User enlisted successfully!',
                type: 'success',
                previewUrl: res.previewUrl
            });
            setName('');
            setEmail('');
            setPassword('');
            setPhone('');
            setChildName('');
        } else {
            setMessage({ text: res.message, type: 'error' });
        }
        setIsSubmitting(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to dismiss this user from the fleet?')) {
            const res = await deleteUser(id);
            if (!res.success) alert(res.message);
        }
    };

    const teachers = users.filter(u => u.role === 'teacher');
    const parents = users.filter(u => u.role === 'parent');

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <span className="bg-blue-500 p-2 rounded-lg"><UserPlus className="text-white" size={32} /></span>
                User Management
            </h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-1">
                    <div className="glass-panel p-6 sticky top-24">
                        <h3 className="text-xl font-bold mb-6">Enlist New Member</h3>

                        {message.text && (
                            <div className={`p-3 rounded-lg mb-4 text-sm ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                <div>{message.text}</div>
                                {message.previewUrl && (
                                    <div className="mt-2 text-xs">
                                        <a
                                            href={message.previewUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline hover:text-white"
                                        >
                                            View Sent Email Preview ↗
                                        </a>
                                    </div>
                                )}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Jane Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="jane@gmail.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Temporary Password</label>
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    required
                                    className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="0123456789"
                                />
                            </div>
                            {role === 'parent' && (
                                <div>
                                    <label className="block text-sm font-medium mb-1">Child's Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                                        value={childName}
                                        onChange={(e) => setChildName(e.target.value)}
                                        placeholder="Cadet Name"
                                    />
                                </div>
                            )}
                            {role === 'teacher' && (
                                <div>
                                    <label className="block text-sm font-medium mb-1">Assign Class</label>
                                    <select
                                        className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white"
                                        value={assignedClass}
                                        onChange={(e) => setAssignedClass(e.target.value)}
                                    >
                                        {CLASSES.map(c => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-medium mb-1">Account Permission</label>
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setRole('teacher')}
                                        className={`flex-1 py-2 rounded-lg border transition-all ${role === 'teacher' ? 'bg-blue-500 border-blue-400 text-white' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}
                                    >
                                        Teacher
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole('parent')}
                                        className={`flex-1 py-2 rounded-lg border transition-all ${role === 'parent' ? 'bg-purple-500 border-purple-400 text-white' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}
                                    >
                                        Parent
                                    </button>
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-space-accent hover:opacity-90 py-3 rounded-lg font-bold transition-all disabled:opacity-50"
                            >
                                {isSubmitting ? 'Enlisting...' : 'Enlist Member'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Lists */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Teachers */}
                    <div className="glass-panel p-6">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Shield className="text-blue-400" size={20} />
                            Teaching Staff
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-gray-400 text-sm border-b border-white/10">
                                        <th className="p-3">Name</th>
                                        <th className="p-3">Contact</th>
                                        <th className="p-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {teachers.map(t => (
                                        <tr key={t._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                            <td className="p-3 font-bold">{t.name}</td>
                                            <td className="p-3 text-gray-400">
                                                <div className="text-sm">{t.email}</div>
                                                <div className="text-xs">{t.phone}</div>
                                                <div className="text-xs text-blue-400 mt-1">Class: {t.assignedClass}</div>
                                            </td>
                                            <td className="p-3 text-right">
                                                <button
                                                    onClick={() => handleDelete(t._id)}
                                                    className="text-gray-500 hover:text-red-500 p-2 rounded-full hover:bg-red-500/10 transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {teachers.length === 0 && (
                                        <tr><td colSpan="3" className="p-8 text-center text-gray-500">No teachers found in the database.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Parents */}
                    <div className="glass-panel p-6">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <User className="text-purple-400" size={20} />
                            Guardians (Parents)
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-gray-400 text-sm border-b border-white/10">
                                        <th className="p-3">Name / Cadet</th>
                                        <th className="p-3">Contact</th>
                                        <th className="p-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {parents.map(p => (
                                        <tr key={p._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                            <td className="p-3">
                                                <div className="font-bold">{p.name}</div>
                                                <div className="text-xs text-purple-400">Child: {p.childName}</div>
                                            </td>
                                            <td className="p-3 text-gray-400">
                                                <div className="text-sm">{p.email}</div>
                                                <div className="text-xs">{p.phone}</div>
                                            </td>
                                            <td className="p-3 text-right">
                                                <button
                                                    onClick={() => handleDelete(p._id)}
                                                    className="text-gray-500 hover:text-red-500 p-2 rounded-full hover:bg-red-500/10 transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {parents.length === 0 && (
                                        <tr><td colSpan="3" className="p-8 text-center text-gray-500">No parents registered in the system.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
