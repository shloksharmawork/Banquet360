"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BookingsPage() {
    return (
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
            <Link href="/dashboard/customer" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={16} />
                <span className="text-sm font-bold">Back to Dashboard</span>
            </Link>

            <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl font-black tracking-tight mb-8"
            >
                All <span className="text-primary italic">Bookings</span>
            </motion.h1>

            <div className="glass-card p-12 text-center">
                <Calendar size={48} className="mx-auto text-white/20 mb-4" />
                <p className="text-white/40">Your booking history will appear here.</p>
            </div>
        </div>
    );
}
