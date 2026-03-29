import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import PostForm from '../components/PostForm';
import ClassFilter from '../components/ClassFilter';
import { Bell, Image as ImageIcon, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';

const Dashboard = () => {
    const { user } = useAuth();
    const { notices, gallery, fetchNotices, fetchGallery } = useData();
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchNotices();
        fetchGallery();
    }, []);

    // Filter Logic
    const filteredNotices = notices.filter(n => filter === 'all' || n.category === 'all' || n.category === filter);
    const filteredGallery = gallery.filter(g => filter === 'all' || g.category === 'all' || g.category === filter);

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-start">
                <div className="flex-1 text-center sm:text-left">
                    <h1 className="text-2xl md:text-4xl font-bold mb-1">
                        Welcome, <span className="text-space-accent">{user?.name || 'Explorer'}</span>!
                        <span className="ml-3 text-sm bg-white/10 px-3 py-1 rounded-full text-gray-300 border border-white/10 align-middle">
                            {user?.role?.toUpperCase()}
                        </span>
                    </h1>
                    <p className="text-xs text-space-accent font-bold tracking-[0.3em] uppercase mb-4">Hopperz N Jumperz Academy</p>
                    <p className="text-base md:text-xl text-gray-300">Current Mission Status: <span className="text-green-400 font-bold">ACTIVE</span></p>
                </div>
                <div className="hidden sm:block">
                    <Mascot size="w-32" />
                </div>
            </div>

            {(user?.role === 'admin' || user?.role === 'teacher') && <PostForm />}

            <div className="mb-8">
                <h3 className="text-lg font-bold mb-2 text-gray-300">Filter Mission Data</h3>
                <ClassFilter selected={filter} onChange={setFilter} />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Recent Notices */}
                <div className="glass-panel p-4 md:p-6 hover:border-space-accent/50 transition-colors group">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                            <Bell className="text-space-stars" />
                            Latest Notices
                        </h2>
                        <Link to="/notices" className="text-sm text-space-accent hover:underline">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {filteredNotices.length === 0 ? (
                            <p className="text-gray-500 text-sm">No new notices for this sector.</p>
                        ) : (
                            filteredNotices.slice(0, 3).map((notice) => (
                                <div key={notice._id} className="bg-space-dark/40 p-4 rounded-lg border border-white/5">
                                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                                        <Calendar size={12} />
                                        <span>{notice.date}</span>
                                        {notice.category !== 'all' && (
                                            <span className="text-space-accent border border-space-accent/30 px-1 rounded ml-auto uppercase text-[10px]">
                                                {notice.category}
                                            </span>
                                        )}
                                    </div>
                                    <h4 className="font-bold text-lg mb-1">{notice.title}</h4>
                                    <p className="text-gray-300 text-sm line-clamp-2">
                                        {notice.content}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Recent Gallery */}
                <div className="glass-panel p-4 md:p-6 hover:border-space-accent/50 transition-colors group">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                            <ImageIcon className="text-pink-400" />
                            Galaxy Gallery
                        </h2>
                        <Link to="/gallery" className="text-sm text-space-accent hover:underline">View All</Link>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {filteredGallery.length === 0 ? (
                            <div className="col-span-2 text-center text-gray-500 text-sm py-4">No imagery captured yet.</div>
                        ) : (
                            filteredGallery.slice(0, 4).map((img) => (
                                <div key={img._id} className="aspect-square bg-space-dark/50 rounded-lg overflow-hidden relative group/img">
                                    <img
                                        src={img.url}
                                        alt={img.caption}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1 text-xs text-center truncate opacity-0 group-hover/img:opacity-100 transition-opacity">
                                        {img.caption}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
