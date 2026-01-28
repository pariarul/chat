'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
    Search,
    Send,
    LogOut,
    User as UserIcon,
    MessageCircle,
    MoreVertical,
    ChevronLeft,
    Code
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatDashboard() {
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const scrollRef = useRef(null);
    const router = useRouter();

    useEffect(() => {
        fetchCurrentUser();
        fetchUsers();
    }, []);

    useEffect(() => {
        if (selectedUser) {
            fetchMessages();
            const interval = setInterval(fetchMessages, 3000);
            return () => clearInterval(interval);
        }
    }, [selectedUser]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const fetchCurrentUser = async () => {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
            const data = await res.json();
            setCurrentUser(data.user);
        } else {
            router.push('/login');
        }
        setLoading(false);
    };

    const fetchUsers = async () => {
        const res = await fetch('/api/users');
        if (res.ok) {
            const data = await res.json();
            setUsers(data.users);
        }
    };

    const fetchMessages = async () => {
        if (!selectedUser) return;
        const res = await fetch(`/api/messages?receiverId=${selectedUser._id}`);
        if (res.ok) {
            const data = await res.json();
            setMessages(data.messages);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedUser) return;

        const tempMsg = {
            _id: Date.now().toString(),
            senderId: currentUser.userId,
            receiverId: selectedUser._id,
            message: newMessage,
            createdAt: new Date().toISOString(),
        };

        setMessages([...messages, tempMsg]);
        setNewMessage('');

        const res = await fetch('/api/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ receiverId: selectedUser._id, message: newMessage }),
        });

        if (res.ok) {
            fetchMessages();
        }
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    const scrollToBottom = () => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center bg-[#0f172a]">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="h-screen flex bg-[#0f172a] text-slate-200 overflow-hidden font-sans">
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? '350px' : '0px', opacity: isSidebarOpen ? 1 : 0 }}
                className={`${isSidebarOpen ? 'flex' : 'hidden'} md:flex flex-col border-r border-slate-800 bg-[#0f172a] transition-all duration-300 relative z-20`}
            >
                <div className="p-6 border-b border-slate-800">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                            <div className="p-2 bg-blue-600 rounded-lg">
                                <MessageCircle size={20} className="text-white" />
                            </div>
                            Aura <span className="text-blue-500">Chat</span>
                        </h1>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => router.push('/profile')}
                                title="Developer & Profile"
                                className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-blue-400 transition-colors"
                            >
                                <Code size={20} />
                            </button>
                            <button onClick={handleLogout} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
                                <LogOut size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search contacts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
                    {filteredUsers.map((user) => (
                        <div
                            key={user._id}
                            onClick={() => {
                                setSelectedUser(user);
                                if (window.innerWidth < 768) setIsSidebarOpen(false);
                            }}
                            className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer hover:bg-slate-800/50 transition-all group mb-1 ${selectedUser?._id === user._id ? 'bg-slate-800 shadow-lg' : ''}`}
                        >
                            <div className="relative">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white shadow-lg ${selectedUser?._id === user._id ? 'bg-blue-600' : 'bg-slate-700'}`}>
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-[#0f172a] rounded-full"></div>
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold text-white truncate">{user.name}</h3>
                                    <span className="text-[10px] bg-slate-700 text-slate-400 px-1.5 py-0.5 rounded uppercase tracking-wider">{user.role || 'User'}</span>
                                </div>
                                <p className="text-sm text-slate-500 truncate">{user.email}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div
                    className="p-4 border-t border-slate-800 bg-slate-900/30 cursor-pointer hover:bg-slate-800/50 transition-all"
                    onClick={() => router.push('/profile')}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/10">
                            {currentUser?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 overflow-hidden text-left">
                            <p className="text-sm font-semibold text-white truncate">{currentUser?.name}</p>
                            <p className="text-xs text-slate-500 truncate">View Profile</p>
                        </div>
                    </div>
                </div>
            </motion.aside>

            <main className="flex-1 flex flex-col relative bg-[#111b27]">
                {selectedUser ? (
                    <>
                        <div className="p-4 md:p-6 border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-10">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setIsSidebarOpen(true)}
                                    className="md:hidden p-2 hover:bg-slate-800 rounded-lg text-slate-400"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-blue-500/20">
                                    {selectedUser.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">{selectedUser.name}</h2>
                                    <p className="text-xs text-green-500 font-medium">Active Now</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
                                    <MoreVertical size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-transparent custom-scrollbar">
                            {messages.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
                                    <MessageCircle size={48} className="mb-4" />
                                    <p>No messages yet. Say hi! 👋</p>
                                </div>
                            ) : (
                                messages.map((msg, idx) => {
                                    const isMe = msg.senderId === currentUser.userId;
                                    return (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            key={msg._id || idx}
                                            className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className="max-w-[75%] md:max-w-[60%] group">
                                                <div
                                                    className={`p-3 md:p-4 rounded-2xl shadow-sm ${isMe
                                                        ? 'bg-blue-600 text-white rounded-br-none'
                                                        : 'bg-slate-800 text-slate-200 rounded-bl-none'
                                                        }`}
                                                >
                                                    <p className="text-[15px] leading-relaxed break-words">{msg.message}</p>
                                                </div>
                                                <p className={`text-[10px] mt-1 text-slate-500 ${isMe ? 'text-right' : 'text-left'}`}>
                                                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </motion.div>
                                    );
                                })
                            )}
                            <div ref={scrollRef} />
                        </div>

                        <div className="p-4 md:p-6 bg-[#0f172a]/80 backdrop-blur-md border-t border-slate-800">
                            <form onSubmit={handleSendMessage} className="flex items-center gap-3">
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        placeholder="Type your message here..."
                                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 px-5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={!newMessage.trim()}
                                    className="p-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-95"
                                >
                                    <Send size={24} />
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8 text-center animate-fade-in">
                        <div className="w-24 h-24 bg-slate-800/50 rounded-3xl flex items-center justify-center mb-6 border border-slate-700">
                            <MessageCircle size={48} className="text-blue-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2">Welcome to Aura Chat</h2>
                        <p className="max-w-md">Select a contact from the sidebar to start a secure, real-time conversation.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
