"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Calendar, UserCheck } from "lucide-react";
import Link from "next/link";

export default function BookingSuccessPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 max-w-2xl mx-auto flex flex-col items-center text-center">
            <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                className="w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-600 rounded-[40px] flex items-center justify-center shadow-[0_0_50px_rgba(52,211,153,0.3)] mb-10"
            >
                <CheckCircle2 size={64} className="text-white" />
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl font-black tracking-tighter mb-6"
            >
                Reservation <span className="text-primary italic">Live</span>!
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/60 text-lg mb-12"
            >
                Your hall reservation has been broadcasted to the management grid. <br />
                <span className="text-white font-bold italic">Admin 1</span> is now reviewing your documents for initial validation.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
            >
                <Link href="/dashboard/customer" className="group glass p-8 rounded-[32px] border border-white/10 hover:border-white/30 transition-all flex flex-col items-center">
                    <Calendar size={32} className="text-primary mb-4" />
                    <h3 className="font-bold text-lg mb-1">Track Status</h3>
                    <p className="text-white/40 text-xs font-medium">Monitor approval steps</p>
                </Link>

                <Link href="/" className="group glass p-8 rounded-[32px] border border-white/10 hover:border-white/30 transition-all flex flex-col items-center">
                    <UserCheck size={32} className="text-accent mb-4" />
                    <h3 className="font-bold text-lg mb-1">Return Home</h3>
                    <p className="text-white/40 text-xs font-medium">Explore more spaces</p>
                </Link>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-16 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/20"
            >
                <span>Ref ID:</span>
                <span className="text-white/40">B360-XQR-9102</span>
            </motion.div>
        </div>
    );
}
