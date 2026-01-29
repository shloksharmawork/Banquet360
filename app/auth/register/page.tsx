"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, Mail, Lock, User, ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserRole } from "@/lib/roles";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [secretKey, setSecretKey] = useState("");
    const [role, setRole] = useState<string>(UserRole.CUSTOMER);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, role, secretKey: role !== UserRole.CUSTOMER ? secretKey : undefined }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Registration failed");

            // SUCCESS - Redirect based on role
            if (role === UserRole.ADMIN1) router.push("/dashboard/admin1");
            else if (role === UserRole.ADMIN2) router.push("/dashboard/admin2");
            else if (role === UserRole.ADMIN3) router.push("/dashboard/admin3");
            else router.push("/dashboard/customer");

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
            {/* Bg elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card w-full max-w-xl border border-white/10 p-10 relative z-10"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-lg">
                        <UserPlus size={32} className="text-black" />
                    </div>
                    <h1 className="text-3xl font-black mb-2 tracking-tight">Create Account</h1>
                    <p className="text-white/40 font-medium">Join the next generation of banquet management.</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-6 text-sm flex items-center gap-2"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleRegister} className="space-y-6">
                    {/* Role Selection Tabs */}
                    <div className="grid grid-cols-2 gap-2 p-1 glass rounded-2xl border border-white/5 mb-8">
                        <button
                            type="button"
                            onClick={() => setRole(UserRole.CUSTOMER)}
                            className={cn(
                                "py-3 rounded-xl text-sm font-bold transition-all",
                                role === UserRole.CUSTOMER ? "bg-white text-black shadow-lg" : "text-white/40 hover:text-white"
                            )}
                        >
                            Customer
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole(UserRole.ADMIN1)}
                            className={cn(
                                "py-3 rounded-xl text-sm font-bold transition-all",
                                role !== UserRole.CUSTOMER ? "bg-white text-black shadow-lg" : "text-white/40 hover:text-white"
                            )}
                        >
                            Management
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {role !== UserRole.CUSTOMER && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="grid grid-cols-3 gap-2 mb-6"
                            >
                                {[UserRole.ADMIN1, UserRole.ADMIN2, UserRole.ADMIN3].map((r) => (
                                    <button
                                        key={r}
                                        type="button"
                                        onClick={() => setRole(r)}
                                        className={cn(
                                            "py-2 px-1 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                                            role === r ? "border-primary text-primary bg-primary/10" : "border-white/10 text-white/40 hover:border-white/20"
                                        )}
                                    >
                                        {r}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {role !== UserRole.CUSTOMER && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="space-y-2 mb-6"
                        >
                            <label className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Admin Secret Key</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40" size={18} />
                                <input
                                    type="password"
                                    required={role !== UserRole.CUSTOMER}
                                    value={secretKey}
                                    onChange={(e) => setSecretKey(e.target.value)}
                                    className="w-full glass bg-primary/5 border border-primary/20 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all font-medium placeholder:text-primary/20"
                                    placeholder="Enter Secret Key"
                                />
                            </div>
                        </motion.div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all font-medium"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all font-medium"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all font-medium"
                                placeholder="Create a strong password"
                            />
                        </div>
                    </div>

                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-start gap-3">
                        <ShieldCheck size={20} className="text-primary shrink-0" />
                        <p className="text-[10px] text-white/40 leading-relaxed uppercase font-bold tracking-wider">
                            By joining, you agree to our terms. For the hackathon, you can choose any role (Admin 1-3) to explore the full logic of the hierarchical workflow.
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-white text-black py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <>
                            <span>Join Banquet360</span>
                            <ArrowRight size={20} />
                        </>}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm">
                    <span className="text-white/40">Already have an account? </span>
                    <Link href="/auth/login" className="text-accent font-bold hover:underline">Sign In</Link>
                </div>
            </motion.div>
        </div >
    );
}
