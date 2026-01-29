"use client";

import { motion } from "framer-motion";
import { Shield, Users, CheckCircle, XCircle, Clock, Search, Filter, ArrowRight, FileText, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { BookingStatus } from "@/lib/statuses";

interface AdminDashboardProps {
    level: 1 | 2 | 3;
    title: string;
    subtitle: string;
}

export default function AdminDashboard({ level, title, subtitle }: AdminDashboardProps) {
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ pending: 0, actioned: 0, rejected: 0 });

    const statusMap = {
        1: BookingStatus.PENDING,
        2: [BookingStatus.VERIFIED_ADMIN1, BookingStatus.PAYMENT_REVIEW], // Admin 2 sees both
        3: BookingStatus.TECHNICAL_CHECK_ADMIN2
    };

    const nextStatusMap = {
        1: BookingStatus.VERIFIED_ADMIN1,
        2: BookingStatus.TECHNICAL_CHECK_ADMIN2, // Default forward, but overridden below
        3: BookingStatus.APPROVED_ADMIN3
    };

    const currentTargetStatus = level === 2 ?
        [BookingStatus.VERIFIED_ADMIN1, BookingStatus.PAYMENT_REVIEW].join(',') :
        statusMap[level as keyof typeof statusMap];

    const fetchBookings = async () => {
        try {
            setLoading(true);
            // Handle array for Admin 2
            const statusQuery = level === 2 ?
                `status=${BookingStatus.VERIFIED_ADMIN1}&status=${BookingStatus.PAYMENT_REVIEW}` :
                `status=${currentTargetStatus}`;

            const res = await fetch(`/api/booking/list?${statusQuery}`);
            const data = await res.json();
            if (data.bookings) {
                setBookings(data.bookings);
                setStats(prev => ({ ...prev, pending: data.bookings.length }));
            }
        } catch (error) {
            console.error("Fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, [level]); // Re-fetch when level changes

    const handleAction = async (bookingId: string, currentStatus?: string) => {
        try {
            let nextStatus = nextStatusMap[level];

            // Special logic for Admin 2
            if (level === 2) {
                if (currentStatus === BookingStatus.VERIFIED_ADMIN1) {
                    nextStatus = BookingStatus.PAYMENT_REQUESTED;
                } else if (currentStatus === BookingStatus.PAYMENT_REVIEW) {
                    nextStatus = BookingStatus.TECHNICAL_CHECK_ADMIN2;
                }
            }

            const res = await fetch("/api/booking/update-status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ bookingId, status: nextStatus })
            });

            if (res.ok) {
                setBookings(prev => prev.filter(b => b._id !== bookingId));
                setStats(prev => ({ ...prev, actioned: prev.actioned + 1, pending: prev.pending - 1 }));
            }
        } catch (error) {
            console.error("Action error:", error);
        }
    };

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedBookingForFiles, setSelectedBookingForFiles] = useState<any>(null);

    const filteredBookings = bookings.filter(b =>
        (b.customerId && b.customerId.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (b.eventType && b.eventType.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleReject = async (bookingId: string) => {
        if (!confirm("Are you sure you want to REJECT this application?")) return;

        try {
            const res = await fetch("/api/booking/update-status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ bookingId, status: BookingStatus.REJECTED })
            });

            if (res.ok) {
                setBookings(prev => prev.filter(b => b._id !== bookingId));
                setStats(prev => ({ ...prev, rejected: prev.rejected + 1, pending: prev.pending - 1 }));
            }
        } catch (error) {
            console.error("Rejection error:", error);
        }
    };

    const [requestChanges, setRequestChanges] = useState<string | null>(null); // bookingId
    const [changeNote, setChangeNote] = useState("");

    // Admin Creation
    const [showAdminForm, setShowAdminForm] = useState(false);
    const [newAdminData, setNewAdminData] = useState({ name: "", email: "", password: "", role: "" });
    const [creatingAdmin, setCreatingAdmin] = useState(false);

    const handleCreateAdmin = async () => {
        if (!newAdminData.name || !newAdminData.email || !newAdminData.password || !newAdminData.role) {
            alert("All fields are required");
            return;
        }
        try {
            setCreatingAdmin(true);
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newAdminData)
            });
            if (res.ok) {
                alert("Admin created successfully!");
                setShowAdminForm(false);
                setNewAdminData({ name: "", email: "", password: "", role: "" });
            } else {
                const error = await res.json();
                alert("Failed: " + (error.message || error.error || "Unknown error"));
            }
        } catch (error) {
            console.error("Admin creation error:", error);
            alert("Failed to create admin");
        } finally {
            setCreatingAdmin(false);
        }
    };

    const handleRequestChanges = async (bookingId: string) => {
        try {
            const res = await fetch("/api/booking/update-status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ bookingId, status: BookingStatus.CHANGE_REQUESTED, adminNotes: changeNote })
            });

            if (res.ok) {
                setBookings(prev => prev.filter(b => b._id !== bookingId));
                setStats(prev => ({ ...prev, actioned: prev.actioned + 1, pending: prev.pending - 1 }));
                setRequestChanges(null);
                setChangeNote("");
            }
        } catch (error) {
            console.error("Change Request error:", error);
        }
    };

    // ... return JSX ...
    // Update AdminQueueItem props

    return (
        // ... (unchanged parts)
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
            {/* ... Header ... */}

            {/* ... Operational Stats ... */}

            {/* Admin Creation */}
            {(level === 2 || level === 3) && (
                <div className="glass-card border border-white/5 overflow-hidden mb-8">
                    <div className="p-8 border-b border-white/5">
                        <h3 className="text-xl font-bold mb-2">Create New Admin</h3>
                        <p className="text-white/40 text-sm">
                            {level === 3 ? "Create Admin 1 or Admin 2 accounts" : "Create Admin 1 accounts"}
                        </p>
                    </div>
                    {!showAdminForm ? (
                        <div className="p-8">
                            <button
                                onClick={() => setShowAdminForm(true)}
                                className="w-full bg-white text-black py-4 rounded-2xl font-black hover:opacity-90 transition-all"
                            >
                                + New Admin Account
                            </button>
                        </div>
                    ) : (
                        <div className="p-8 space-y-4">
                            <input
                                type="text"
                                placeholder="Name"
                                value={newAdminData.name}
                                onChange={(e) => setNewAdminData({ ...newAdminData, name: e.target.value })}
                                className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-primary"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={newAdminData.email}
                                onChange={(e) => setNewAdminData({ ...newAdminData, email: e.target.value })}
                                className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-primary"
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                value={newAdminData.password}
                                onChange={(e) => setNewAdminData({ ...newAdminData, password: e.target.value })}
                                className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-primary"
                            />
                            <select
                                value={newAdminData.role}
                                onChange={(e) => setNewAdminData({ ...newAdminData, role: e.target.value })}
                                className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-primary [&>option]:bg-black [&>option]:text-white"
                            >
                                <option value="">Select Role</option>
                                <option value="ADMIN1">Admin 1</option>
                                {level === 3 && <option value="ADMIN2">Admin 2</option>}
                            </select>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => { setShowAdminForm(false); setNewAdminData({ name: "", email: "", password: "", role: "" }); }}
                                    className="flex-1 glass border border-white/10 py-4 rounded-2xl font-black text-white/60 hover:text-white transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleCreateAdmin}
                                    disabled={creatingAdmin}
                                    className="flex-1 bg-primary text-black py-4 rounded-2xl font-black hover:opacity-90 transition-all disabled:opacity-50"
                                >
                                    {creatingAdmin ? "Creating..." : "Create Admin"}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Task Queue */}
            <div className="glass-card border border-white/5 overflow-hidden min-h-[400px]">
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <h3 className="text-xl font-bold">Request Queue ({level === 2 ? "Pending Payment & Review" : currentTargetStatus})</h3>
                    {/* ... Live Data badge ... */}
                </div>

                {loading ? (
                    // ... Loading ...
                    <div className="flex flex-col items-center justify-center py-20 text-white/20">
                        <Loader2 className="animate-spin mb-4" size={40} />
                        <p className="font-bold tracking-widest uppercase text-xs">Synchronizing with Database...</p>
                    </div>
                ) : filteredBookings.length === 0 ? (
                    // ... Empty ...
                    <div className="flex flex-col items-center justify-center py-20 text-white/20">
                        <CheckCircle size={60} className="mb-4 opacity-10" />
                        <p className="font-black text-2xl mb-1">Queue Clear</p>
                        <p className="text-sm">No bookings match your criteria.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-white/5">
                        {filteredBookings.map((booking) => (
                            <AdminQueueItem
                                key={booking._id}
                                id={booking._id}
                                customer={"Customer: " + (booking.customerId?.substring(0, 8) || "Guest")}
                                event={booking.eventType || "Event"}
                                date={new Date(booking.eventDate).toLocaleDateString()}
                                level={level}
                                status={booking.status}
                                onAction={() => handleAction(booking._id, booking.status)}
                                onReject={() => handleReject(booking._id)}
                                onRequestChanges={() => setRequestChanges(booking._id)}
                                onViewFiles={() => setSelectedBookingForFiles(booking)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* ... File Modal ... */}
        </div>
    );
}

// ... MiniStat ...

function AdminQueueItem({ id, customer, event, date, level, status, onAction, onReject, onRequestChanges, onViewFiles }: any) {
    const [performing, setPerforming] = useState(false);

    const handleClick = async () => {
        setPerforming(true);
        await onAction();
        setPerforming(false);
    };

    const getActionLabel = () => {
        if (level === 2) {
            if (status === BookingStatus.VERIFIED_ADMIN1) return "Request Payment";
            if (status === BookingStatus.PAYMENT_REVIEW) return "Verify Payment";
        }
        if (level === 3) return "Final Approve";
        return "Approve & Forward";
    };

    return (
        <div className="p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-white/[0.02] transition-colors">
            <div className="flex items-center gap-6">
                <div className="w-12 h-12 glass rounded-2xl border border-white/10 flex items-center justify-center font-black text-primary text-xs shrink-0 uppercase">
                    BK-{id.substring(id.length - 4)}
                </div>
                <div>
                    <h4 className="font-bold text-lg">{customer}</h4>
                    <p className="text-white/40 text-sm mt-0.5">{event} • {date}</p>
                    {level === 2 && (
                        <span className={cn("text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border mt-2 inline-block",
                            status === BookingStatus.PAYMENT_REVIEW ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                        )}>
                            {status === BookingStatus.PAYMENT_REVIEW ? "Payment Received" : "Awaiting Action"}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-8 w-full md:w-auto">
                <div className="text-right hidden lg:block">
                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Action Required</p>
                    <p className="text-xs font-bold text-primary italic">
                        {level === 2 && status === BookingStatus.VERIFIED_ADMIN1 ? "Send Payment Link" : "Verify & Move Next"}
                    </p>
                </div>

                <div className="flex gap-3 w-full md:w-auto">
                    <button onClick={onViewFiles} className="flex-1 md:flex-none glass px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all text-sm font-bold border border-white/10">
                        <FileText size={16} />
                        <span>Files</span>
                    </button>
                    <button onClick={onReject} title="Reject" className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20 transition-colors">
                        <XCircle size={20} />
                    </button>
                    {level === 1 && (
                        <button onClick={onRequestChanges} title="Request Changes" className="w-12 h-12 flex items-center justify-center rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 hover:bg-yellow-500/20 transition-colors">
                            <Clock size={20} />
                        </button>
                    )}
                    <button
                        onClick={handleClick}
                        disabled={performing}
                        className="flex-1 md:flex-none bg-white text-black px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all text-sm font-black min-w-[160px]"
                    >
                        {performing ? (
                            <Loader2 className="animate-spin" size={16} />
                        ) : (
                            <>
                                <span>{getActionLabel()}</span>
                                <ArrowRight size={16} />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

function CreateAdminForm({ level }: { level: number }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("ADMIN1");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await fetch("/api/admin/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, role })
            });
            const data = await res.json();

            if (res.ok) {
                setMessage("Success: " + data.message);
                setName("");
                setEmail("");
                setPassword("");
            } else {
                setMessage("Error: " + data.message);
            }
        } catch (error: any) {
            setMessage("Error: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 ml-1">New Admin Name</label>
                <input required value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" className="w-full glass bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent/50" />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 ml-1">Email</label>
                <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@banquet360.com" className="w-full glass bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent/50" />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 ml-1">Password</label>
                <input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Strong Password" className="w-full glass bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent/50" />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 ml-1">Role Permission</label>
                <select value={role} onChange={e => setRole(e.target.value)} className="w-full glass bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent/50 text-white">
                    <option value="ADMIN1" className="text-black">Admin 1 (Staff)</option>
                    {level === 3 && <option value="ADMIN2" className="text-black">Admin 2 (Ops)</option>}
                </select>
            </div>
            <div>
                <button disabled={loading} type="submit" className="w-full bg-accent text-white font-bold py-3 rounded-xl hover:bg-accent/80 transition-colors disabled:opacity-50">
                    {loading ? "Creating..." : "Create Admin"}
                </button>
            </div>
            {message && <p className="col-span-full text-xs font-bold mt-2 text-white/60">{message}</p>}
        </form>
    );
}
