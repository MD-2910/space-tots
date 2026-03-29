import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Rocket, UserPlus } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('parent');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!email.endsWith('@gmail.com')) {
            setError('Please use a valid @gmail.com address for mission comms!');
            return;
        }

        if (password.length < 6) {
            setError('Secret code must be at least 6 characters long!');
            return;
        }

        const res = await register({ name, email, password, role });

        if (res.success) {
            // Redirect to login page as requested
            navigate('/login');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center w-full px-4 pt-12">
            <div className="w-full max-w-sm md:max-w-md mx-auto">
                <div className="glass-panel p-6 md:p-8">
                    <div className="text-center mb-4 md:mb-8">
                        <div className="bg-space-light mx-auto w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-2 md:mb-4 border border-space-accent/50">
                            <UserPlus size={24} className="text-space-accent md:w-8 md:h-8" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-1">Join the HNJ Fleet</h2>
                        <p className="text-space-accent text-[10px] font-bold tracking-[0.2em] uppercase mb-4">Empowering Future & Inspiring Excellence</p>
                        <p className="text-gray-300">Begin your space adventure!</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg mb-6 text-sm text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-3 md:space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-1 pl-1">Mission Role</label>
                            <div className="flex bg-space-dark/50 p-1 rounded-lg border border-white/5">
                                <button
                                    type="button"
                                    className={`flex-1 py-2 rounded-md transition-all ${role === 'parent' ? 'bg-space-accent text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                                    onClick={() => setRole('parent')}
                                >
                                    Parent
                                </button>
                                <button
                                    type="button"
                                    className={`flex-1 py-2 rounded-md transition-all ${role === 'teacher' ? 'bg-space-accent text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                                    onClick={() => setRole('teacher')}
                                >
                                    Teacher
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 pl-1">Full Name</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-space-accent transition-all text-white placeholder-gray-500"
                                placeholder="Commander Shepard"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 pl-1">Email Coordinates (@gmail.com)</label>
                            <input
                                type="email"
                                required
                                className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-space-accent transition-all text-white placeholder-gray-500"
                                placeholder="cadet@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 pl-1">Create Secret Code</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-space-accent transition-all text-white placeholder-gray-500 pr-10"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                >
                                    {showPassword ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" y1="2" x2="22" y2="22" /></svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
                                    )}
                                </button>
                            </div>
                            <p className="text-xs text-gray-400 mt-1 ml-1">Must be at least 6 characters</p>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-space-accent hover:opacity-90 py-3 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
                        >
                            <span>Sign Up</span>
                            <Rocket size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </form>

                    <p className="text-center mt-4 md:mt-6 text-sm text-gray-400">
                        Already enlisted? <Link to="/login" className="text-space-accent hover:underline">Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
