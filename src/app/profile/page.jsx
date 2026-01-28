'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Calendar, ArrowLeft, Shield, Code, Heart, Github, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const res = await fetch('/api/auth/me');
            if (res.ok) {
                const data = await res.json();
                setUser(data.user);
            } else {
                router.push('/login');
            }
        } catch (error) {
            console.error('Error fetching user:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center bg-[#0f172a]">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => router.push('/chat')}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Chat
                </button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* User Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:col-span-1"
                    >
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center">
                            <div className="relative w-32 h-32 mx-auto mb-6">
                                <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 border-4 border-slate-900 rounded-full"></div>
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-1">{user?.name}</h2>
                            <p className="text-slate-400 text-sm mb-2">{user?.email}</p>
                            <span className="inline-block px-3 py-1 bg-blue-600/20 text-blue-400 text-xs font-bold rounded-full uppercase tracking-widest mb-6">
                                {user?.role || 'User'}
                            </span>

                            <div className="space-y-3 pt-6 border-t border-slate-800">
                                <div className="flex items-center gap-3 text-sm text-slate-400">
                                    <Shield size={16} className="text-blue-500" />
                                    <span>Verified Account</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-400">
                                    <Calendar size={16} className="text-blue-500" />
                                    <span>Joined Jan 2026</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Account Details & Developer Info */}
                    <div className="md:col-span-2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
                        >
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <User className="text-blue-500" size={24} />
                                Account Information
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
                                    <div className="mt-1 p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white">
                                        {user?.name}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Address</label>
                                    <div className="mt-1 p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white">
                                        {user?.email}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20 rounded-3xl p-8"
                        >
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Code className="text-blue-500" size={24} />
                                About the Developer
                            </h3>
                            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                                <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/20">
                                    <Code size={32} className="text-white" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-white mb-2">Aura Chat Dev Team</h4>
                                    <p className="text-slate-400 leading-relaxed mb-6">
                                        Developed with <Heart size={16} className="inline text-red-500 mx-1" /> by a passionate full-stack developer specializing in creating high-performance, real-time communication applications.
                                    </p>
                                    <div className="flex items-center justify-center md:justify-start gap-4">
                                        <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-slate-300">
                                            <Github size={20} />
                                        </a>
                                        <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-slate-300">
                                            <Twitter size={20} />
                                        </a>
                                        <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-slate-300">
                                            <Linkedin size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
