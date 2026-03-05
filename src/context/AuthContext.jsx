import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initialize user from token to stay logged in on refresh
    useEffect(() => {
        const checkUser = async () => {
            const token = localStorage.getItem('token');
            console.log('🔐 AuthContext: Checking user, token exists:', !!token);
            if (token) {
                try {
                    const data = await api('/auth/me');
                    setUser(data);
                    console.log('✅ AuthContext: User loaded:', data);
                } catch (err) {
                    console.error('❌ AuthContext: Failed to fetch user', err);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false);
            console.log('🏁 AuthContext: Loading complete');
        };
        checkUser();
    }, []);

    const login = async (email, password) => {
        try {
            const data = await api('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });

            localStorage.setItem('token', data.token);
            setUser(data.user);
            return { success: true, user: data.user };
        } catch (err) {
            return { success: false, message: err.message };
        }
    };

    const register = async (newUser) => {
        try {
            const data = await api('/auth/register', {
                method: 'POST',
                body: JSON.stringify(newUser),
            });

            // If you want to auto-login after register:
            // setUser(data.user);
            // localStorage.setItem('token', data.token);

            return { success: true };
        } catch (err) {
            return { success: false, message: err.message };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

