"use client";

import { motion } from "framer-motion";
import { CreditCard, ShieldCheck, ArrowRight, Loader2, Calendar, MapPin, DollarSign, Wallet } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function PaymentPage() {
    const [loading, setLoading] = useState(false);
    const [method, setMethod] = useState("card");
    const router = useRouter();

    const handlePay = () => {
        setLoading(true);
        setTimeout(() => {
            router.push("/booking/success");
        }, 2000);
    };

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 max-w-5xl mx-auto">
            <div className="text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full border border-white/10 mb-6"
                >
                    <ShieldCheck size={14} className="text-primary" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Secure Settlement Grid</span>
                </motion.div>
                <h1 className="text-5xl font-black tracking-tighter">Finalize <span className="text-primary italic">Investment</span>.</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Payment Info */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="glass-card p-10 border border-white/5">
                        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                            <Wallet size={20} className="text-primary" />
                            Payment Instrument
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            <PaymentMethod
                                id="card"
                                label="Credit / Debit"
                                icon={CreditCard}
                                active={method === "card"}
                                onClick={() => setMethod("card")}
                            />
                            <PaymentMethod
                                id="upi"
                                label="Instant UPI"
                                icon={DollarSign}
                                active={method === "upi"}
                                onClick={() => setMethod("upi")}
                            />
                        </div>

                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">Cardholder Name</label>
                                <input type="text" className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-primary/50 transition-all font-bold" placeholder="ALEX VISIONARY" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">Card Intelligence Num</label>
                                <input type="text" className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-primary/50 transition-all font-bold tracking-[0.5em]" placeholder="•••• •••• •••• 9801" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">Validity</label>
                                    <input type="text" className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-primary/50 transition-all font-bold" placeholder="MM / YY" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">Security Grid (CVV)</label>
                                    <input type="password" size={3} className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-primary/50 transition-all font-bold" placeholder="•••" />
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Summary */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card p-10 border border-primary/20 bg-primary/5">
                        <h3 className="text-xl font-bold mb-6">Reservation Abstract</h3>
                        <div className="space-y-4 mb-8">
                            <SummaryItem icon={MapPin} label="Venue" value="Grand Crystal Ballroom" />
                            <SummaryItem icon={Calendar} label="Date" value="Oct 24, 2026" />
                            <div className="h-px bg-white/10 my-6" />
                            <div className="flex justify-between items-end">
                                <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Total Transaction</p>
                                <p className="text-4xl font-black text-primary">$4,500</p>
                            </div>
                        </div>

                        <button
                            onClick={handlePay}
                            disabled={loading}
                            className="w-full bg-white text-black py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <>
                                <span>Authorize Payment</span>
                                <ArrowRight size={20} />
                            </>}
                        </button>

                        <p className="text-[9px] text-center text-white/20 uppercase font-bold tracking-widest mt-6">
                            Authorized via Banquet360 Secure Auth Layer
                        </p>
                    </div>

                    <div className="glass-card p-8 border border-white/5 flex items-center gap-4">
                        <div className="w-10 h-10 glass rounded-full flex items-center justify-center text-primary">
                            <ShieldCheck size={20} />
                        </div>
                        <p className="text-[10px] font-bold text-white/40 leading-tight uppercase tracking-widest">
                            Funds are held in high-security escrow until Admin 1 completes verification.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function PaymentMethod({ id, label, icon: Icon, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex items-center gap-4 p-5 rounded-2xl border transition-all",
                active ? "bg-white text-black border-white shadow-xl" : "glass border-white/10 text-white/40 hover:text-white"
            )}
        >
            <Icon size={20} />
            <span className="font-bold text-sm tracking-tight">{label}</span>
        </button>
    );
}

function SummaryItem({ icon: Icon, label, value }: any) {
    return (
        <div className="flex justify-between items-center text-sm font-medium">
            <div className="flex items-center gap-2 text-white/30">
                <Icon size={14} />
                <span>{label}</span>
            </div>
            <span className="text-white">{value}</span>
        </div>
    );
}
