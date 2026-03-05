import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Rocket, LogOut, Star } from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen relative font-sans text-white">


            {/* Navigation */}
            <nav className="glass-panel mx-4 mt-4 px-6 py-4 flex justify-between items-center sticky top-4 z-50">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-space-accent p-2 rounded-full group-hover:animate-float">
                        <Rocket size={24} className="text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold font-display tracking-wide uppercase">hnj</span>
                        <span className="text-[10px] text-space-accent font-bold tracking-[0.2em] uppercase leading-none">Hopperz n Jumperz</span>
                    </div>
                </Link>

                {user ? (
                    <div className="flex items-center gap-6">
                        <Link to="/gallery" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Gallery</Link>
                        <Link to="/notices" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Notices</Link>

                        {user.role === 'admin' && (
                            <>
                                <Link to="/admin/dashboard" className="text-space-accent hover:underline text-sm uppercase font-bold tracking-widest">Admin Hub</Link>
                                <Link to="/admin/users" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Users</Link>
                                <Link to="/admin/attendance" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Staff Roll</Link>
                            </>
                        )}

                        {(user.role === 'teacher' || user.role === 'admin') && (
                            <>
                                <Link to="/registry" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Cadets</Link>
                                <Link to="/attendance" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Cadet Roll</Link>
                                <Link to="/dashboard-stats" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Stats</Link>
                            </>
                        )}
                        {user.role === 'parent' && (
                            <>
                                <Link to="/attendance" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Attendance</Link>
                                <Link to="/dashboard-stats" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Stats</Link>
                                <Link to="/fees" className="hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest">Fees</Link>
                            </>
                        )}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 hover:text-red-400 transition-colors"
                        >
                            <LogOut size={18} />
                            <span>Sign Out</span>
                        </button>
                    </div>
                ) : (
                    <div className="flex gap-4">
                        <Link to="/login" className="hover:text-space-accent transition-colors">Login</Link>
                        <Link to="/register" className="bg-space-accent hover:bg-opacity-80 transition-colors px-4 py-2 rounded-full font-medium">
                            Join Mission
                        </Link>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 relative z-10">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
