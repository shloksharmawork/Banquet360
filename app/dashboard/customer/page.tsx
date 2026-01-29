"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Calendar, Clock, CheckCircle, ArrowRight, Loader2, Info, CreditCard, Edit, Download, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { BookingStatus } from "@/lib/statuses";

export default function CustomerDashboardPage() {
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [processingPayment, setProcessingPayment] = useState(false);
    const [paymentModalOpen, setPaymentModalOpen] = useState<string | null>(null); // bookingId
    const [stats, setStats] = useState({
        totalBookings: 0,
        pendingApprovals: 0,
        confirmed: 0,
    });

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/booking/list");
            const data = await res.json();
            if (data.bookings) {
                setBookings(data.bookings);

                // Calculate stats
                const total = data.bookings.length;
                const pending = data.bookings.filter((b: any) =>
                    [BookingStatus.PENDING, BookingStatus.VERIFIED_ADMIN1, BookingStatus.TECHNICAL_CHECK_ADMIN2, BookingStatus.PAYMENT_REQUESTED, BookingStatus.PAYMENT_REVIEW].includes(b.status)
                ).length;
                const active = data.bookings.filter((b: any) => b.status === BookingStatus.APPROVED_ADMIN3).length;

                setStats({
                    totalBookings: total,
                    pendingApprovals: pending,
                    confirmed: active
                });
            }
        } catch (error) {
            console.error("Fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handlePayment = async (bookingId: string) => {
        setProcessingPayment(true);
        try {
            // Simulate processing delay
            await new Promise(r => setTimeout(r, 2000));

            const res = await fetch("/api/payment/process", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ bookingId, paymentDetails: { method: "card", last4: "4242" } })
            });

            if (res.ok) {
                alert("Payment Successful! Processing for final review.");
                setPaymentModalOpen(null);
                fetchBookings(); // Refresh list
            } else {
                alert("Payment Failed. Please try again.");
            }
        } catch (error) {
            console.error("Payment error", error);
        } finally {
            setProcessingPayment(false);
        }
    };

    const [editModalOpen, setEditModalOpen] = useState<any>(null); // booking object
    const [editForm, setEditForm] = useState({ guestCount: "", eventDate: "" });

    const handleEditOpen = (booking: any) => {
        setEditForm({
            guestCount: booking.guestCount || "",
            eventDate: booking.eventDate ? new Date(booking.eventDate).toISOString().split('T')[0] : ""
        });
        setEditModalOpen(booking);
    };

    const handleEditSubmit = async () => {
        if (!editModalOpen) return;
        setProcessingPayment(true); // Reuse loading state
        try {
            const res = await fetch("/api/booking/edit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    bookingId: editModalOpen._id,
                    guestCount: parseInt(editForm.guestCount),
                    eventDate: editForm.eventDate
                })
            });

            if (res.ok) {
                alert("Booking updated successfully! Sent for re-verification.");
                setEditModalOpen(null);
                fetchBookings();
            } else {
                const data = await res.json();
                alert("Failed to update: " + data.message);
            }
        } catch (error) {
            console.error("Edit error", error);
        } finally {
            setProcessingPayment(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-4xl font-black tracking-tight mb-2"
                    >
                        Welcome, <span className="text-primary italic">Event Visionary</span>.
                    </motion.h1>
                    <p className="text-white/40 font-medium">Manage your bookings and explore new luxury halls in real-time.</p>
                </div>

                <Link href="/booking/new" className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-black hover:scale-105 transition-all shadow-xl">
                    <Plus size={20} />
                    <span>New Booking</span>
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <StatCard label="Total Requests" value={stats.totalBookings} icon={Calendar} color="text-blue-400" />
                <StatCard label="In Verification" value={stats.pendingApprovals} icon={Clock} color="text-yellow-400" />
                <StatCard label="Approved Hits" value={stats.confirmed} icon={CheckCircle} color="text-green-400" />
            </div>

            {/* Recent Bookings List */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Calendar size={20} className="text-primary" />
                    <span>Active Bookings</span>
                </h3>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-white/20">
                        <Loader2 className="animate-spin mb-4" size={40} />
                        <p className="font-bold tracking-widest uppercase text-xs">Syncing with Grid...</p>
                    </div>
                ) : bookings.length === 0 ? (
                    <div className="glass-card p-20 flex flex-col items-center justify-center text-center border-dashed border-white/5">
                        <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6 text-white/10">
                            <Info size={32} />
                        </div>
                        <h4 className="text-2xl font-black mb-2">No active bookings found</h4>
                        <p className="text-white/40 max-w-sm mb-8">Start your journey by reserving one of our premium 360° halls.</p>
                        <Link href="/booking/new" className="bg-primary text-black px-8 py-4 rounded-full font-black hover:scale-105 transition-all">
                            CREATE FIRST BOOKING
                        </Link>
                    </div>
                ) : (
                    bookings.map((booking) => (
                        <BookingItem
                            key={booking._id}
                            id={"BK-" + booking._id.substring(booking._id.length - 4).toUpperCase()}
                            hall={booking.eventType + " Event"}
                            date={new Date(booking.eventDate).toLocaleDateString()}
                            status={booking.status}
                            price={"$" + booking.totalAmount.toLocaleString()}
                            onPay={() => setPaymentModalOpen(booking._id)}
                            onEdit={() => handleEditOpen(booking)}
                            onDownload={() => window.open(`/invoice/${booking._id}`, '_blank')}
                        />
                    ))
                )}
            </div>

            {/* Payment Modal */}
            <AnimatePresence>
                {paymentModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#0a0a0a] border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative"
                        >
                            <button onClick={() => setPaymentModalOpen(null)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors">
                                <X size={20} />
                            </button>

                            <div className="p-8 text-center pt-12">
                                <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CreditCard size={32} />
                                </div>
                                <h3 className="text-2xl font-black mb-2">Secure Payment</h3>
                                <p className="text-white/60 text-sm mb-8">Complete your transaction securely to proceed to the final verification phase.</p>

                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 mb-8 text-left">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-bold uppercase text-white/40">Item</span>
                                        <span className="text-xs font-bold uppercase text-white/40">Amount</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold">Total Booking Cost</span>
                                        <span className="font-bold text-xl text-primary">$2,550.00</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handlePayment(paymentModalOpen)}
                                    disabled={processingPayment}
                                    className="w-full bg-white text-black py-4 rounded-xl font-black text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                >
                                    {processingPayment ? <Loader2 className="animate-spin" /> : "Confirm Payment"}
                                </button>
                                <div className="flex items-center justify-center gap-2 mt-4 text-white/20 text-[10px] uppercase font-bold tracking-widest">
                                    <CheckCircle size={10} />
                                    <span>256-Bit SSL Encrypted</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Edit Modal */}
            <AnimatePresence>
                {editModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#0a0a0a] border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative p-8"
                        >
                            <h3 className="text-xl font-bold mb-6">Edit Booking Details</h3>

                            <div className="space-y-4 mb-8">
                                <div>
                                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-2">Event Date</label>
                                    <input
                                        type="date"
                                        value={editForm.eventDate}
                                        onChange={e => setEditForm({ ...editForm, eventDate: e.target.value })}
                                        className="w-full glass bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary invert-calendar-picker"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-2">Guest Count</label>
                                    <input
                                        type="number"
                                        value={editForm.guestCount}
                                        onChange={e => setEditForm({ ...editForm, guestCount: e.target.value })}
                                        className="w-full glass bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary"
                                    />
                                </div>
                                {editModalOpen.adminNotes && (
                                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                                        <p className="text-xs font-bold text-yellow-500 uppercase mb-1">Admin Request:</p>
                                        <p className="text-sm text-yellow-200">{editModalOpen.adminNotes}</p>
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-4">
                                <button onClick={() => setEditModalOpen(null)} className="flex-1 glass border border-white/10 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors">Cancel</button>
                                <button onClick={handleEditSubmit} className="flex-1 bg-primary text-black py-3 rounded-xl font-bold hover:opacity-90 transition-opacity">Submit Changes</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function StatCard({ label, value, icon: Icon, color }: any) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="glass-card p-8 border border-white/5 flex items-center justify-between"
        >
            <div>
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
                <p className="text-4xl font-black">{value}</p>
            </div>
            <div className={cn("w-14 h-14 glass rounded-2xl flex items-center justify-center border border-white/10", color)}>
                <Icon size={24} />
            </div>
        </motion.div>
    );
}

const statusDisplay: Record<string, string> = {
    [BookingStatus.PENDING]: "Phase 1: Admin Verification",
    [BookingStatus.VERIFIED_ADMIN1]: "Phase 2: Admin 2 Review",
    [BookingStatus.PAYMENT_REQUESTED]: "Action: Payment Due",
    [BookingStatus.PAYMENT_REVIEW]: "Processing Payment",
    [BookingStatus.TECHNICAL_CHECK_ADMIN2]: "Phase 3: Final Approval",
    [BookingStatus.APPROVED_ADMIN3]: "Approved & Confirmed",
    [BookingStatus.REJECTED]: "Application Rejected",
};

function BookingItem({ id, hall, date, status, price, onPay, onEdit, onDownload }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-white/20"
        >
            <div className="flex items-center gap-6">
                <div className="w-16 h-16 glass rounded-2xl border border-white/10 flex items-center justify-center shrink-0">
                    <Calendar size={24} className="text-white/60" />
                </div>
                <div>
                    <h4 className="font-bold text-lg">{hall}</h4>
                    <div className="flex gap-4 mt-1 text-xs font-medium text-white/40">
                        <span>ID: {id}</span>
                        <span>•</span>
                        <span>Date: {date}</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:items-end gap-2 w-full md:w-auto">
                <div className={cn(
                    "inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full border border-white/10 text-xs font-bold",
                    status === BookingStatus.APPROVED_ADMIN3 ? "text-green-400" :
                        status === BookingStatus.PAYMENT_REQUESTED ? "text-yellow-400 bg-yellow-400/10 border-yellow-400/20" : "text-primary"
                )}>
                    <div className={cn(
                        "w-1.5 h-1.5 rounded-full animate-pulse",
                        status === BookingStatus.APPROVED_ADMIN3 ? "bg-green-400 text-green-400" :
                            status === BookingStatus.PAYMENT_REQUESTED ? "bg-yellow-400" : "bg-primary"
                    )} />
                    {statusDisplay[status] || status}
                </div>
                <p className="text-xl font-black mr-2">{price}</p>
            </div>

            <div className="w-full md:w-auto flex gap-2">
                {status === BookingStatus.PAYMENT_REQUESTED ? (
                    <button onClick={onPay} className="w-full md:w-auto bg-green-500 text-black px-6 py-4 rounded-full flex items-center justify-center gap-2 text-xs font-bold hover:bg-green-400 transition-colors shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                        <CreditCard size={16} />
                        <span>PAY NOW</span>
                    </button>
                ) : status === BookingStatus.APPROVED_ADMIN3 ? (
                    <button onClick={onDownload} className="w-full md:w-auto glass px-6 py-4 rounded-full flex items-center justify-center gap-2 text-xs font-bold hover:bg-white/10 transition-colors">
                        <Download size={16} />
                        <span>Download Invoice</span>
                    </button>
                ) : status === BookingStatus.PENDING ? (
                    <button onClick={onEdit} className="w-full md:w-auto glass px-6 py-4 rounded-full flex items-center justify-center gap-2 text-xs font-bold hover:bg-white/10 transition-colors">
                        <Edit size={16} />
                        <span>Edit Request</span>
                    </button>
                ) : (
                    <button className="w-full md:w-auto glass px-6 py-4 rounded-full flex items-center justify-center gap-2 opacity-30 cursor-not-allowed text-xs font-bold">
                        <span>Details Locked</span>
                    </button>
                )}
            </div>
        </motion.div>
    );
}
