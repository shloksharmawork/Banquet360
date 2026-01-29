"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { User, LogIn, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        const fetchSession = async () => {
            try {
                const res = await fetch("/api/auth/session");
                const data = await res.json();
                if (data.session) setUser(data.session);
            } catch (err) {
                console.error("Session fetch failed", err);
            }
        };
        fetchSession();
    }, []);

    const handleLogout = async () => {
        try {
            const res = await fetch("/api/auth/logout", { method: "POST" });
            if (res.ok) {
                setUser(null);
                router.push("/");
                router.refresh();
            }
        } catch (err) {
            console.error("Logout failed", err);
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-full px-6 py-3 border border-white/10 shadow-2xl">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform overflow-hidden">
                        {/* If you have a logo, place it in public/logos/logo.png and uncomment below */}
                        {/* <img src="/logos/logo.png" className="w-full h-full object-cover" alt="Logo" /> */}
                        <span className="text-black font-bold text-xl">B</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">Banquet<span className="text-primary">360</span></span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <NavLink href="/halls">Explore Halls</NavLink>
                    {(!user || !user.role?.startsWith('ADMIN')) && (
                        <NavLink href="/booking/new">Book Now</NavLink>
                    )}
                    <NavLink href="/about">About Us</NavLink>
                </div>

                {/* Auth Actions */}
                <div className="hidden md:flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-6">
                            <Link href="/dashboard" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                <LayoutDashboard size={18} />
                                <span className="text-sm font-bold uppercase tracking-wider">{user.name.split(' ')[0]}'s Portal</span>
                            </Link>
                            <button onClick={handleLogout} className="flex items-center gap-2 text-rose-400 hover:text-rose-300 transition-colors px-2 py-2">
                                <LogOut size={18} />
                                <span className="text-xs font-black uppercase">Logout</span>
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link href="/auth/login" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors px-4 py-2">
                                <LogIn size={18} />
                                <span>Login</span>
                            </Link>
                            <Link href="/auth/register" className="gradient-border px-6 py-2 rounded-full overflow-hidden">
                                <span className="relative z-10 text-white font-medium">Join Now</span>
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden mt-4 glass rounded-3xl p-6 flex flex-col gap-4 border border-white/10 shadow-2xl"
                >
                    <Link href="/halls" className="text-lg text-white/80 hover:text-white">Explore Halls</Link>
                    <Link href="/booking/new" className="text-lg text-white/80 hover:text-white">Book Now</Link>
                    <hr className="border-white/10" />
                    {user ? (
                        <>
                            <Link href="/dashboard" className="text-lg text-primary font-bold">My Dashboard</Link>
                            <button onClick={handleLogout} className="text-lg text-rose-400 font-bold text-left">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link href="/auth/login" className="text-lg text-white/80 hover:text-white">Login</Link>
                            <Link href="/auth/register" className="text-lg text-primary font-bold">Join Now</Link>
                        </>
                    )}
                </motion.div>
            )}
        </nav>
    );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href} className="relative text-white/70 hover:text-white transition-colors group">
            {children}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
        </Link>
    );
}
