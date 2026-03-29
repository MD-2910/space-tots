import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Rocket, LogOut, Menu, X } from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const menuRef = useRef(null);

    const handleLogout = () => {
        logout();
        setIsMobileMenuOpen(false);
        navigate('/login');
    };

    const closeMenu = () => {
        setIsMobileMenuOpen(false);
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                closeMenu();
            }
        };

        if (isMobileMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMobileMenuOpen]);

    const NavLinks = ({ mobile = false }) => {
        const linkClass = mobile 
            ? "block py-3 px-4 hover:bg-white/10 transition-colors text-base uppercase font-bold tracking-widest border-b border-white/5 last:border-0" 
            : "hover:text-space-accent transition-colors text-sm uppercase font-bold tracking-widest";

        return (
            <>
                <Link to="/gallery" className={linkClass} onClick={closeMenu}>Gallery</Link>
                <Link to="/notices" className={linkClass} onClick={closeMenu}>Notices</Link>
                <Link to="/about" className={linkClass} onClick={closeMenu}>About</Link>

                {user?.role === 'admin' && (
                    <>
                        <Link to="/admin/dashboard" className={`${linkClass} ${!mobile ? 'text-space-accent hover:underline' : 'text-space-accent'}`} onClick={closeMenu}>Admin Hub</Link>
                        <Link to="/admin/users" className={linkClass} onClick={closeMenu}>Users</Link>
                        <Link to="/admin/attendance" className={linkClass} onClick={closeMenu}>Staff Roll</Link>
                    </>
                )}

                {(user?.role === 'teacher' || user?.role === 'admin') && (
                    <>
                        <Link to="/registry" className={linkClass} onClick={closeMenu}>Cadets</Link>
                        <Link to="/attendance" className={linkClass} onClick={closeMenu}>Cadet Roll</Link>
                        <Link to="/dashboard-stats" className={linkClass} onClick={closeMenu}>Stats</Link>
                    </>
                )}
                {user?.role === 'parent' && (
                    <>
                        <Link to="/attendance" className={linkClass} onClick={closeMenu}>Attendance</Link>
                        <Link to="/fees" className={linkClass} onClick={closeMenu}>Fees</Link>
                    </>
                )}
            </>
        );
    };

    return (
        <div className="min-h-screen relative font-sans text-white">

            {/* Navigation */}
            <nav className="glass-panel mx-2 md:mx-4 mt-4 px-4 md:px-6 py-3 md:py-4 flex justify-between items-center sticky top-4 z-50">
                <Link to="/" className="flex items-center gap-2 group flex-shrink-0" onClick={closeMenu}>
                    <div className="bg-space-accent p-2 rounded-full group-hover:animate-float">
                        <Rocket size={24} className="text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-lg md:text-2xl font-bold font-display tracking-wide uppercase">hnj</span>
                        <span className="text-[8px] md:text-[10px] text-space-accent font-bold tracking-[0.2em] uppercase leading-none hidden sm:block">Hopperz n Jumperz</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-6">
                    {user ? (
                        <>
                            <NavLinks />
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 hover:text-red-400 transition-colors ml-4 pl-4 border-l border-white/20"
                            >
                                <LogOut size={18} />
                                <span>Sign Out</span>
                            </button>
                        </>
                    ) : (
                        <div className="flex gap-4 items-center">
                            <Link to="/login" className="hover:text-space-accent transition-colors">Login</Link>
                            <Link to="/register" className="bg-space-accent hover:bg-opacity-80 transition-colors px-4 py-2 rounded-full font-medium">
                                Join Mission
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle Button */}
                <div className="lg:hidden flex items-center">
                    <button 
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-gray-300 hover:text-white focus:outline-none"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
                
                {/* Mobile Menu Dropdown */}
                {isMobileMenuOpen && (
                    <div 
                        ref={menuRef}
                        className="absolute top-full left-0 right-0 mt-2 mx-4 bg-space-dark/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden lg:hidden flex flex-col z-50 animate-fade-in"
                    >
                        {user ? (
                            <div className="flex flex-col py-2">
                                <NavLinks mobile={true} />
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center justify-center gap-2 hover:bg-white/10 text-red-400 transition-colors py-4 mt-2 border-t border-white/10"
                                >
                                    <LogOut size={18} />
                                    <span className="font-bold tracking-widest uppercase">Sign Out</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col p-4 gap-4">
                                <Link to="/login" className="text-center py-3 border border-white/20 rounded-xl hover:bg-white/5 transition-colors font-bold uppercase tracking-wider" onClick={closeMenu}>Login</Link>
                                <Link to="/register" className="bg-space-accent text-center py-3 rounded-xl font-bold uppercase tracking-wider" onClick={closeMenu}>
                                    Join Mission
                                </Link>
                            </div>
                        )}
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
