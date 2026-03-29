import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import ClassFilter from '../components/ClassFilter';
import { Calendar, AlertCircle, Trash2 } from 'lucide-react';

import PostForm from '../components/PostForm';

const Notices = () => {
    const { user } = useAuth();
    const { notices, deleteNotice, fetchNotices } = useData();
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchNotices();
    }, []);

    const filteredNotices = notices.filter(n => filter === 'all' || n.category === 'all' || n.category === filter);
    const isAdmin = user?.role === 'admin';
    const canPost = isAdmin || user?.role === 'teacher';

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3">
                <span className="bg-space-accent p-2 rounded-lg"><Calendar className="text-white" size={32} /></span>
                Mission Updates
            </h1>

            {canPost && <PostForm initialType="notice" />}

            <ClassFilter selected={filter} onChange={setFilter} />

            <div className="space-y-6">
                {filteredNotices.length === 0 ? (
                    <p className="text-center text-gray-500 text-lg">All systems quiet. No updates for this frequency.</p>
                ) : (
                    filteredNotices.map((notice) => (
                        <div key={notice._id} className="glass-panel p-6 animate-float flex flex-col md:flex-row gap-6 hover:shadow-2xl transition-all relative group">
                            <div className="flex-shrink-0">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold ${notice.type === 'holiday' ? 'bg-pink-500' : 'bg-space-stars text-space-dark'}`}>
                                    {notice.date.split('/')[1] || notice.date.split(' ')[0]} {/* Simple date parsing fail-safe */}
                                </div>
                            </div>

                            <div className="flex-grow">
                                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                                    <AlertCircle size={14} />
                                    <span className="uppercase tracking-widest">{notice.type}</span>
                                    <span>•</span>
                                    <span>{notice.date}</span>
                                    {notice.category !== 'all' && (
                                        <span className="bg-space-accent/20 text-space-accent px-2 rounded ml-2 uppercase text-xs">
                                            {notice.category}
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-xl md:text-2xl font-bold mb-2">{notice.title}</h3>
                                <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">
                                    {notice.content}
                                </p>
                            </div>

                            {isAdmin && (
                                <button
                                    onClick={() => deleteNotice(notice._id)}
                                    className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-space-dark"
                                    title="Delete Notice"
                                >
                                    <Trash2 size={20} />
                                </button>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Notices;
