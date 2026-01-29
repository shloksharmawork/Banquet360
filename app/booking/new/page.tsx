"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Music, Heart, Briefcase, Wand2, ArrowRight, Loader2, PartyPopper, Check, Eye, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Hall360Viewer, { Scene } from "@/components/Hall360Viewer";

// Mock scenes for now (replace with real data later if available)
const mockScene: Scene = {
    id: "main",
    image: "https://photo-sphere-viewer-data.netlify.app/assets/sphere.jpg", // Placeholder
    hotspots: [],
    arrows: []
};

export default function NewBookingPage() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [halls, setHalls] = useState<any[]>([]);
    const [loadingHalls, setLoadingHalls] = useState(true);
    const [previewHall, setPreviewHall] = useState<any | null>(null);
    const router = useRouter();

    const [formData, setFormData] = useState<{
        hallIds: string[],
        eventType: string,
        guestCount: number,
        eventDate: string,
        specialRequests: string
    }>({
        hallIds: [],
        eventType: "Wedding",
        guestCount: 200,
        eventDate: "",
        specialRequests: ""
    });

    useEffect(() => {
        const fetchHalls = async () => {
            try {
                const res = await fetch("/api/hall/list");
                const data = await res.json();
                if (data.halls) {
                    setHalls(data.halls);
                }
            } catch (error) {
                console.error("Failed to fetch halls", error);
            } finally {
                setLoadingHalls(false);
            }
        };
        fetchHalls();
    }, []);

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const toggleHall = (hallId: string) => {
        setFormData(prev => {
            const exists = prev.hallIds.includes(hallId);
            if (exists) {
                return { ...prev, hallIds: prev.hallIds.filter(id => id !== hallId) };
            } else {
                return { ...prev, hallIds: [...prev.hallIds, hallId] };
            }
        });
    };

    const calculateTotal = () => {
        const hallTotal = halls
            .filter(h => formData.hallIds.includes(h._id))
            .reduce((sum, h) => sum + h.pricePerDay, 0);
        return hallTotal + 150; // Base service fee
    };

    const handleSubmit = async () => {
        if (!formData.eventDate) {
            alert("Please select a 'Magic Date' for your event before submitting.");
            setStep(2);
            return;
        }
        if (formData.hallIds.length === 0) {
            alert("Please select at least one hall.");
            setStep(3);
            return;
        }
        setLoading(true);
        try {
            const res = await fetch("/api/booking/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    hallIds: formData.hallIds,
                    eventDate: formData.eventDate,
                    guestCount: formData.guestCount,
                    eventType: formData.eventType,
                    totalAmount: calculateTotal()
                })
            });

            if (res.ok) {
                router.push("/booking/success");
            } else {
                const error = await res.json();
                alert("Booking failed: " + (error.error || error.message));
            }
        } catch (err) {
            console.error(err);
            alert("An unexpected error occurred.");
        } finally {
            setLoading(false);
        }
    };

    const eventTypes = [
        { id: "Wedding", icon: Heart, color: "text-rose-400" },
        { id: "Corporate", icon: Briefcase, color: "text-blue-400" },
        { id: "Party", icon: Music, color: "text-fuchsia-400" },
    ];

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 max-w-6xl mx-auto overflow-hidden">
            {/* Background visual engine */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
                <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[100px] rounded-full" />
                <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[100px] rounded-full" />
            </div>

            <div className="text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-6 py-2 glass rounded-full border border-white/10 mb-6"
                >
                    <Wand2 size={16} className="text-primary animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-widest text-white/60">AI Reservation Engine</span>
                </motion.div>
                <h1 className="text-5xl font-black tracking-tighter">Reserve your <span className="text-primary italic">Dream Space</span>.</h1>
            </div>

            <div className="glass-card p-1 items-stretch overflow-hidden">
                {/* Step Indicator */}
                <div className="flex bg-white/5 rounded-[22px] overflow-hidden">
                    {[1, 2, 3, 4].map((s) => (
                        <div key={s} className={cn(
                            "flex-1 py-4 text-center text-[10px] font-black uppercase tracking-widest transition-all",
                            step === s ? "bg-white text-black" : "text-white/20"
                        )}>
                            Step 0{s}
                        </div>
                    ))}
                </div>

                <div className="p-10">
                    {step === 1 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-sm font-black uppercase tracking-widest text-white/40">Select Event Nature</label>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {eventTypes.map((type) => (
                                        <button
                                            key={type.id}
                                            onClick={() => setFormData({ ...formData, eventType: type.id })}
                                            className={cn(
                                                "flex flex-col items-center gap-4 p-8 glass rounded-[32px] border transition-all",
                                                formData.eventType === type.id ? "border-white bg-white/10 scale-105" : "border-white/5 hover:border-white/10"
                                            )}
                                        >
                                            <type.icon size={32} className={type.color} />
                                            <span className="font-bold text-lg">{type.id}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <button onClick={handleNext} className="w-full bg-white text-black py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:opacity-90 transition-all">
                                <span>Personalize my Event</span>
                                <ArrowRight size={20} />
                            </button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-sm font-black uppercase tracking-widest text-white/40">Guest Count</label>
                                    <div className="relative">
                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                                        <input
                                            type="number"
                                            value={formData.guestCount || ""}
                                            onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value) || 0 })}
                                            className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-5 pl-12 pr-4 text-white focus:outline-none focus:border-primary font-bold text-xl"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-sm font-black uppercase tracking-widest text-white/40">Magic Date <span className="text-rose-400">*</span></label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                                        <input
                                            type="date"
                                            required
                                            min={new Date().toISOString().split("T")[0]}
                                            value={formData.eventDate}
                                            onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                                            className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-5 pl-12 pr-4 text-white focus:outline-none focus:border-primary font-bold text-xl [color-scheme:dark]"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={handleBack} className="flex-1 glass border border-white/10 py-5 rounded-2xl font-black text-white/60">Back</button>
                                <button
                                    onClick={() => {
                                        if (!formData.eventDate) {
                                            alert("Please select your 'Magic Date' to continue.");
                                            return;
                                        }
                                        handleNext();
                                    }}
                                    className="flex-[2] bg-white text-black py-5 rounded-2xl font-black flex items-center justify-center gap-3">
                                    <span>Find Available Spaces</span>
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-black uppercase tracking-widest text-white/40">Select Halls</label>
                                <span className="text-xs bg-accent/20 text-accent px-3 py-1 rounded-full font-bold">Multiple Selection Allowed</span>
                            </div>

                            {loadingHalls ? (
                                <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin" /></div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {halls.map(hall => {
                                        const isSelected = formData.hallIds.includes(hall._id);
                                        return (
                                            <div key={hall._id} onClick={() => toggleHall(hall._id)} className={cn("relative group cursor-pointer overflow-hidden rounded-[24px] border transition-all duration-300", isSelected ? "border-primary bg-primary/5 shadow-[0_0_30px_rgba(var(--primary),0.2)]" : "border-white/10 glass hover:border-white/20")}>
                                                <div className="absolute top-4 right-4 z-10">
                                                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center transition-all", isSelected ? "bg-primary text-black" : "bg-black/40 text-white/20 border border-white/10")}>
                                                        <Check size={16} />
                                                    </div>
                                                </div>
                                                <div className="h-48 bg-black/40 relative overflow-hidden group">
                                                    {/* Image placeholder */}
                                                    {(() => {
                                                        let imageUrl = "/placeholder.jpg";
                                                        // Local portfolio images
                                                        if (hall.name.includes("Crystal")) imageUrl = "/halls/crystal-ballroom/entry.jpg";
                                                        else if (hall.name.includes("Nexus")) imageUrl = "/halls/tech-nexus/entry.jpg";
                                                        else if (hall.name.includes("Neon")) imageUrl = "/halls/neon-sky/entry.jpg";
                                                        else if (hall.name.includes("Rose")) imageUrl = "/halls/rose-garden/entry.jpg";

                                                        return (
                                                            <img
                                                                src={imageUrl}
                                                                alt={hall.name}
                                                                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                                                            />
                                                        );
                                                    })()}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); setPreviewHall(hall); }}
                                                        className="absolute bottom-4 left-4 z-20 google-btn glass px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold hover:bg-white/20 transition-all"
                                                    >
                                                        <Eye size={14} /> 360° Preview
                                                    </button>
                                                </div>
                                                <div className="p-6">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h3 className="font-bold text-xl">{hall.name}</h3>
                                                        <span className="font-black text-lg text-primary">${hall.pricePerDay.toLocaleString()}</span>
                                                    </div>
                                                    <div className="flex gap-4 text-sm text-white/40">
                                                        <div className="flex items-center gap-1"><Users size={14} /> {hall.capacity} Guests</div>
                                                        <div className="flex items-center gap-1"><Calendar size={14} /> Available</div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            <div className="flex gap-4">
                                <button onClick={handleBack} className="flex-1 glass border border-white/10 py-5 rounded-2xl font-black text-white/60">Back</button>
                                <button
                                    onClick={() => {
                                        if (formData.hallIds.length === 0) {
                                            alert("Please select at least one hall.");
                                            return;
                                        }

                                        // Capacity Check
                                        const selectedHalls = halls.filter(h => formData.hallIds.includes(h._id));
                                        const totalCapacity = selectedHalls.reduce((sum, h) => sum + h.capacity, 0);

                                        if (formData.guestCount > totalCapacity) {
                                            alert(`Selected halls capacity (${totalCapacity}) is less than your guest count (${formData.guestCount}). Please select more halls or reduce guest count.`);
                                            return;
                                        }

                                        handleNext();
                                    }}
                                    className="flex-[2] bg-white text-black py-5 rounded-2xl font-black flex items-center justify-center gap-3">
                                    <span>Review Summary</span>
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                            <div className="glass-card bg-primary/5 p-8 border border-primary/20 space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 glass rounded-full flex items-center justify-center text-primary">
                                        <PartyPopper size={20} />
                                    </div>
                                    <h4 className="text-xl font-bold">Booking Summary</h4>
                                </div>
                                <p className="text-white/60 text-sm italic">
                                    "Your {formData.eventType} for {formData.guestCount} guests is being processed by our high-level administrative grid. Admin1 will begin document verification immediately upon submission."
                                </p>
                                <div className="grid grid-cols-2 gap-4 mt-6">
                                    <div className="bg-black/40 p-4 rounded-xl">
                                        <p className="text-[10px] uppercase font-bold text-white/20 mb-1">Selected Halls ({formData.hallIds.length})</p>
                                        <p className="text-xl font-black">${(calculateTotal() - 150).toLocaleString()}</p>
                                    </div>
                                    <div className="bg-black/40 p-4 rounded-xl">
                                        <p className="text-[10px] uppercase font-bold text-white/20 mb-1">Service Fee</p>
                                        <p className="text-xl font-black">$150</p>
                                    </div>
                                    <div className="col-span-2 bg-primary/20 p-4 rounded-xl border border-primary/20 flex justify-between items-center">
                                        <p className="text-sm font-bold text-primary uppercase tracking-widest">Total Estimated Cost</p>
                                        <p className="text-3xl font-black text-white">${calculateTotal().toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button onClick={handleBack} className="flex-1 glass border border-white/10 py-5 rounded-2xl font-black text-white/60">Edit Details</button>
                                <button onClick={handleSubmit} disabled={loading} className="flex-[2] bg-primary text-black py-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(var(--primary),0.3)]">
                                    {loading ? <Loader2 className="animate-spin" /> : <>
                                        <span>Confirm & Submit</span>
                                        <ArrowRight size={20} />
                                    </>}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* 360 Preview Modal */}
            <AnimatePresence>
                {previewHall && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="w-full max-w-4xl bg-black rounded-[40px] border border-white/10 overflow-hidden relative shadow-2xl"
                        >
                            <button onClick={() => setPreviewHall(null)} className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all text-white">
                                <X size={20} />
                            </button>
                            <div className="h-[600px]">
                                <Hall360Viewer initialScene={{ ...mockScene, image: previewHall.images?.[0] || mockScene.image }} />
                            </div>
                            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none">
                                <h3 className="text-3xl font-black mb-1">{previewHall.name}</h3>
                                <p className="text-white/60">{previewHall.description}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div >
    );
}
