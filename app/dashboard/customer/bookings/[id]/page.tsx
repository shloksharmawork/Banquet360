"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Calendar, MapPin, Users, DollarSign, MessageSquare, Download, FileSearch } from "lucide-react";
import Link from "next/link";
import StatusStepper from "@/components/StatusStepper";
import { BookingStatus } from "@/lib/statuses";
import { use } from "react";

export default function BookingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const id = resolvedParams.id;

    // Mock data for the hackathon
    const booking = {
        id,
        hall: "Grand Crystal Ballroom",
        date: "October 24, 2026",
        status: BookingStatus.TECHNICAL_CHECK_ADMIN2, // Demoing a middle status
        guests: 450,
        price: 4500,
        type: "Wedding",
        customerNote: "Need floral arrangements on the stage and special VIP seating for 20 guests."
    };

    return (
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-5xl mx-auto">
            <Link href="/dashboard/customer" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-bold uppercase tracking-widest text-xs">Back to Dashboard</span>
            </Link>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter mb-2">{booking.hall}</h1>
                    <p className="text-white/40 font-medium">Ref ID: <span className="text-white font-bold">{booking.id}</span> • Submitted on Oct 12, 2025</p>
                </div>
                <button className="glass px-8 py-4 rounded-2xl flex items-center gap-3 border border-white/10 hover:bg-white/5 transition-all font-bold">
                    <Download size={20} className="text-primary" />
                    <span>Download Invoice</span>
                </button>
            </div>

            {/* Live Stepper Section */}
            <div className="glass-card mb-12 border border-white/5 pt-10 pb-20">
                <div className="px-10 mb-8 border-b border-white/5 pb-6">
                    <h3 className="text-xl font-bold flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                        Live Journey Track
                    </h3>
                </div>
                <StatusStepper currentStatus={booking.status} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Reservation Info */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-card p-10 border border-white/5">
                        <h4 className="text-lg font-bold mb-8 flex items-center gap-3">
                            <FileSearch size={20} className="text-primary" />
                            Reservation Metrics
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
                            <InfoCell icon={Calendar} label="Event Date" value={booking.date} />
                            <InfoCell icon={Users} label="Guest Forecast" value={booking.guests + " People"} />
                            <InfoCell icon={MapPin} label="Context" value={booking.type} />
                            <InfoCell icon={DollarSign} label="Total Estimate" value={"$" + booking.price} />
                        </div>
                    </div>

                    <div className="glass-card p-10 border border-white/5">
                        <h4 className="text-lg font-bold mb-6 flex items-center gap-3">
                            <MessageSquare size={20} className="text-accent" />
                            Customer Discourse
                        </h4>
                        <p className="text-white/60 leading-relaxed font-medium bg-white/5 p-6 rounded-2xl border border-white/5 italic">
                            "{booking.customerNote}"
                        </p>
                    </div>
                </div>

                {/* Action Panel */}
                <div className="space-y-6">
                    <div className="glass-card p-8 border border-primary/20 bg-primary/5">
                        <h4 className="font-bold text-primary mb-4">Request Action</h4>
                        <p className="text-sm text-white/40 leading-relaxed mb-6 font-medium">
                            Your booking is currently being analyzed by <span className="text-white font-bold">Admin 2</span>.
                            Technical feasibility and technical check is in progress.
                        </p>
                        <button className="w-full bg-white text-black py-4 rounded-xl font-black hover:opacity-90 transition-all shadow-xl">
                            Contact Support
                        </button>
                    </div>

                    <div className="glass-card p-8 border border-white/5">
                        <h4 className="font-bold mb-4">Timeline Details</h4>
                        <div className="space-y-4">
                            <TimelineItem time="12:30 PM" msg="Admin 1 Verified" />
                            <TimelineItem time="10:00 AM" msg="System Pre-check Complete" />
                            <TimelineItem time="09:15 AM" msg="Booking Dispatched" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InfoCell({ icon: Icon, label, value }: any) {
    return (
        <div className="space-y-1">
            <div className="flex items-center gap-2 text-white/30 mb-1">
                <Icon size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
            </div>
            <p className="text-lg font-bold tracking-tight">{value}</p>
        </div>
    );
}

function TimelineItem({ time, msg }: any) {
    return (
        <div className="flex gap-4 items-start">
            <span className="text-[10px] font-black text-white/20 mt-1 shrink-0">{time}</span>
            <p className="text-xs font-bold text-white/60">{msg}</p>
        </div>
    );
}
