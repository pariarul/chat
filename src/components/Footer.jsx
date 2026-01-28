'use client';

import { Heart, Code } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="py-8 px-4 border-t border-slate-800 bg-[#0f172a] text-center">
            <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 text-slate-400">
                    <Code size={18} className="text-blue-500" />
                    <span>Developed by <span className="text-white font-semibold">Aura Dev Team</span></span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <span>Built with</span>
                    <Heart size={14} className="text-red-500 fill-red-500" />
                    <span>using Next.js & MongoDB</span>
                </div>
                <div className="text-slate-600 text-[10px] uppercase tracking-widest mt-2">
                    &copy; 2026 Aura Chat Application
                </div>
            </div>
        </footer>
    );
}
