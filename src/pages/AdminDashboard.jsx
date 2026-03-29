import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Users, BookOpen, Image as ImageIcon, CalendarCheck, ArrowRight, LayoutDashboard, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const { users, students, notices, gallery, schoolInfo, updateSchoolInfo } = useData();
    const [activeTab, setActiveTab] = useState('overview');
    
    // About form state
    const [aboutContent, setAboutContent] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    useEffect(() => {
        if (schoolInfo) {
            setAboutContent(schoolInfo.content);
        }
    }, [schoolInfo]);

    const stats = [
        { label: 'Total Users', value: users.length, icon: Users, color: 'text-blue-400', link: '/admin/users' },
        { label: 'Registered Cadets', value: students.length, icon: BookOpen, color: 'text-purple-400', link: '/registry' },
        { label: 'Mission Updates', value: notices.length, icon: CalendarCheck, color: 'text-green-400', link: '/notices' },
        { label: 'Galaxy Gallery', value: gallery.length, icon: ImageIcon, color: 'text-pink-400', link: '/gallery' },
    ];

    const handleSaveAbout = async () => {
        setIsSaving(true);
        setSaveMessage('');
        const result = await updateSchoolInfo(aboutContent);
        setIsSaving(false);
        if (result.success) {
            setSaveMessage('Information successfully updated.');
            setTimeout(() => setSaveMessage(''), 3000);
        } else {
            setSaveMessage('Failed to update information.');
        }
    };

    return (
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 flex-shrink-0">
                <div className="glass-panel p-4 sticky top-24">
                    <h2 className="text-xl font-bold mb-6 px-2">HNJ <span className="text-space-accent">Admin Hub</span></h2>
                    <nav className="space-y-2">
                        <button 
                            onClick={() => setActiveTab('overview')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left font-medium ${activeTab === 'overview' ? 'bg-space-accent text-white' : 'hover:bg-white/10 text-gray-300'}`}
                        >
                            <LayoutDashboard size={20} />
                            Overview
                        </button>
                        <button 
                            onClick={() => setActiveTab('about')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left font-medium ${activeTab === 'about' ? 'bg-space-accent text-white' : 'hover:bg-white/10 text-gray-300'}`}
                        >
                            <Settings size={20} />
                            Manage About
                        </button>
                    </nav>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1">
                {activeTab === 'overview' && (
                    <div className="animate-fade-in">
                        <header className="mb-8">
                            <h1 className="text-3xl font-bold mb-1">Command Overview</h1>
                            <p className="text-gray-400 font-medium">Academy Oversight & Mission Logistics</p>
                        </header>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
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

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="glass-panel p-6">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                                    <Users className="text-blue-400" size={24} />
                                    Quick User Actions
                                </h3>
                                <div className="space-y-3">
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

                            <div className="glass-panel p-6">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                                    <CalendarCheck className="text-green-400" size={24} />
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
                )}

                {activeTab === 'about' && (
                    <div className="animate-fade-in">
                        <header className="mb-8">
                            <h1 className="text-3xl font-bold mb-1">Manage About Information</h1>
                            <p className="text-gray-400 font-medium">Update the school information visible to Parents</p>
                        </header>
                        
                        <div className="glass-panel p-6 md:p-8">
                            <div className="mb-6">
                                <label className="block text-sm font-bold text-gray-300 uppercase tracking-wide mb-2">About Page Content</label>
                                <textarea 
                                    value={aboutContent}
                                    onChange={(e) => setAboutContent(e.target.value)}
                                    className="w-full bg-space-dark/50 border border-white/10 rounded-xl p-4 text-white min-h-[300px] focus:outline-none focus:border-space-accent transition-colors resize-y"
                                    placeholder="Enter the school's about information here..."
                                />
                                <p className="text-xs text-gray-400 mt-2">This content will be displayed on the About page for all logged-in users.</p>
                            </div>
                            
                            <div className="flex items-center justify-between">
                                <span className={`text-sm font-bold ${saveMessage.includes('Failed') ? 'text-red-400' : 'text-green-400'}`}>
                                    {saveMessage}
                                </span>
                                <button 
                                    onClick={handleSaveAbout}
                                    disabled={isSaving}
                                    className="bg-space-accent hover:bg-opacity-80 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center gap-2 disabled:opacity-50"
                                >
                                    {isSaving ? 'Saving...' : 'Save Configuration'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
        </div>
    );
};

export default AdminDashboard;
