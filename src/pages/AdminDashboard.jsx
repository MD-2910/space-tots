import React from 'react';
import { useData } from '../context/DataContext';
import { Users, BookOpen, Image as ImageIcon, CalendarCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const { users, students, notices, gallery } = useData();

    const stats = [
        { label: 'Total Users', value: users.length, icon: Users, color: 'text-blue-400', link: '/admin/users' },
        { label: 'Registered Cadets', value: students.length, icon: BookOpen, color: 'text-purple-400', link: '/registry' },
        { label: 'Mission Updates', value: notices.length, icon: CalendarCheck, color: 'text-green-400', link: '/notices' },
        { label: 'Galaxy Gallery', value: gallery.length, icon: ImageIcon, color: 'text-pink-400', link: '/gallery' },
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <header className="mb-10 text-center sm:text-left">
                <h1 className="text-4xl font-bold mb-1">HNJ <span className="text-space-accent">Command Hub</span></h1>
                <p className="text-space-accent text-xs font-bold tracking-[0.2em] uppercase mb-4">Empowering Future & Inspiring Excellence</p>
                <p className="text-xl text-gray-400 font-medium">Academy Oversight & Mission Logistics</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, index) => (
                    <div key={index} className="glass-panel p-6 hover:border-space-accent/50 transition-all group cursor-pointer relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <stat.icon size={80} />
                        </div>
                        <div className={`p-3 rounded-lg bg-white/5 w-fit mb-4 ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">{stat.label}</p>
                        <h3 className="text-4xl font-bold mb-4">{stat.value}</h3>
                        <Link to={stat.link} className="text-space-accent text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                            Manage Sector <ArrowRight size={14} />
                        </Link>
                    </div>
                ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="glass-panel p-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                        <Users className="text-blue-400" />
                        Quick User Actions
                    </h3>
                    <div className="space-y-4">
                        <Link
                            to="/admin/users"
                            className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                        >
                            <div>
                                <p className="font-bold">Enlist New Staff</p>
                                <p className="text-sm text-gray-400">Create Teacher or Parent accounts</p>
                            </div>
                            <ArrowRight size={20} className="text-gray-500" />
                        </Link>
                        <Link
                            to="/admin/attendance"
                            className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                        >
                            <div>
                                <p className="font-bold">Staff Roll Call</p>
                                <p className="text-sm text-gray-400">Mark daily teacher attendance</p>
                            </div>
                            <ArrowRight size={20} className="text-gray-500" />
                        </Link>
                    </div>
                </div>

                <div className="glass-panel p-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                        <CalendarCheck className="text-green-400" />
                        System Status
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 border-b border-white/5 last:border-0">
                            <span className="text-gray-400">Database Connection</span>
                            <span className="text-green-400 font-bold flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                STABLE
                            </span>
                        </div>
                        <div className="flex items-center justify-between p-3 border-b border-white/5 last:border-0">
                            <span className="text-gray-400">API Health</span>
                            <span className="text-green-400 font-bold flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                OPTIMAL
                            </span>
                        </div>
                        <div className="flex items-center justify-between p-3 border-b border-white/5 last:border-0">
                            <span className="text-gray-400">Storage Capacity</span>
                            <span className="text-blue-400 font-bold">4.2 TB FREE</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
