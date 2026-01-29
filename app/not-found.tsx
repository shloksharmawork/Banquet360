"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Search, ArrowLeft, Ghost } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black px-6">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] left-[20%] w-[30vw] h-[30vw] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[20%] right-[20%] w-[40vw] h-[40vw] bg-purple-500/10 blur-[150px] rounded-full" />
            </div>

            <div className="relative z-10 text-center max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Icon */}
                    <div className="inline-flex items-center justify-center p-6 glass rounded-full border border-white/10 mb-8 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                        <Ghost size={64} className="text-primary/80" />
                    </div>

                    {/* Text */}
                    <h1 className="text-8xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                        404
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                        Lost in the <span className="text-primary italic">Virtual Space</span>?
                    </h2>
                    <p className="text-white/40 text-lg mb-10 max-w-md mx-auto leading-relaxed">
                        The page you are looking for has vanished into the digital void. Let's get you back to the festivities.
                    </p>

                    {/* Actions */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <Link
                            href="/"
                            className="w-full md:w-auto px-8 py-4 bg-white text-black rounded-full font-black flex items-center justify-center gap-3 hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        >
                            <Home size={20} />
                            <span>Return Home</span>
                        </Link>

                        <Link
                            href="/halls"
                            className="w-full md:w-auto px-8 py-4 glass border border-white/10 text-white rounded-full font-bold flex items-center justify-center gap-3 hover:bg-white/10 transition-all hover:border-primary/50"
                        >
                            <Search size={20} />
                            <span>Explore Halls</span>
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Footer decoration */}
            <div className="absolute bottom-10 text-white/20 text-xs font-mono uppercase tracking-widest">
                Banquet360 &bull; System Status: Nominal
            </div>
        </div>
    );
}
