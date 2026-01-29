"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Users, MapPin, Camera, ArrowRight, Heart, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Hall360Viewer from "@/components/Hall360Viewer";

const ALL_HALLS = [
    {
        id: "h1",
        name: "Grand Crystal Ballroom",
        location: "Level 4, Main Wing",
        capacity: 1200,
        price: 4500,
        type: "Wedding / Royal",
        image: "/halls/crystal-ballroom/entry.jpg",
        panoramaImage: "/halls/crystal-ballroom/center.jpg",
        isSparkle: true,
        // Multi-Scene Configuration
        scenes: {
            entry: {
                id: "entry",
                image: "/halls/crystal-ballroom/entry.jpg",
                fallbackImage: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2096&auto=format&fit=crop",
                hotspots: [{ x: 50, y: 50, label: "Grand Entrance", description: "Double mahogany doors." }],
                arrows: [{ x: 50, y: 50, label: "Enter Ballroom", targetSceneId: "center", direction: "up" }]
            },
            center: {
                id: "center",
                image: "/halls/crystal-ballroom/center.jpg",
                hotspots: [
                    { x: 30, y: 30, label: "Swarovski Chandelier", description: "Imported from Austria." },
                    { x: 70, y: 50, label: "Seating Arrangement", description: "Round tables with silk linen." }
                ],
                arrows: [
                    { x: 20, y: 50, label: "Go to Stage", targetSceneId: "stage", direction: "left" },
                    { x: 80, y: 50, label: "Go to Dining", targetSceneId: "dining", direction: "right" },
                    { x: 50, y: 50, label: "Back to Exit", targetSceneId: "entry", direction: "down" }
                ]
            },
            stage: {
                id: "stage",
                image: "/halls/crystal-ballroom/stage.jpg",
                hotspots: [{ x: 50, y: 60, label: "Main Stage", description: "Adjustable height platform." }],
                arrows: [{ x: 50, y: 50, label: "Back to Center", targetSceneId: "center", direction: "down" }]
            },
            dining: {
                id: "dining",
                image: "/halls/crystal-ballroom/dining.jpg",
                hotspots: [{ x: 50, y: 50, label: "Buffet Area", description: "Heated granite counters." }],
                arrows: [{ x: 50, y: 50, label: "Back to Center", targetSceneId: "center", direction: "down" }]
            }
        }
    },
    {
        id: "h2",
        name: "Tech Nexus Hall",
        location: "Innovation Hub",
        capacity: 500,
        price: 2800,
        type: "Corporate / Minimalist",
        image: "/halls/tech-nexus/entry.jpg",
        panoramaImage: "/halls/tech-nexus/center.jpg",
        isSparkle: false,
        // Multi-Scene Configuration
        scenes: {
            entry: {
                id: "entry",
                image: "/halls/tech-nexus/entry.jpg",
                fallbackImage: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=2096&auto=format&fit=crop",
                hotspots: [{ x: 50, y: 50, label: "Registration Desk", description: "Digital check-in kiosks." }],
                arrows: [{ x: 50, y: 50, label: "Enter Hall", targetSceneId: "center", direction: "up" }]
            },
            center: {
                id: "center",
                image: "/halls/tech-nexus/center.jpg",
                hotspots: [
                    { x: 40, y: 30, label: "Acoustic Panels", description: "Sound absorbing walls." },
                    { x: 70, y: 60, label: "Projector Screen", description: "4K Laser projection." }
                ],
                arrows: [
                    { x: 30, y: 50, label: "Go to Networking Area", targetSceneId: "lobby", direction: "left" },
                    { x: 50, y: 50, label: "Back to Entry", targetSceneId: "entry", direction: "down" }
                ]
            },
            lobby: {
                id: "lobby",
                image: "/halls/tech-nexus/lobby.jpg",
                hotspots: [{ x: 50, y: 50, label: "Coffee Station", description: "Premium brew bar." }],
                arrows: [{ x: 50, y: 50, label: "Back to Hall", targetSceneId: "center", direction: "right" }]
            }
        }
    },
    {
        id: "h3",
        name: "Neon Sky Lounge",
        location: "Rooftop Terrace",
        capacity: 250,
        price: 3200,
        type: "Party / Vibrant",
        image: "/halls/neon-sky/entry.jpg",
        panoramaImage: "/halls/neon-sky/center.jpg",
        isSparkle: true,
        // Multi-Scene Configuration
        scenes: {
            entry: {
                id: "entry",
                image: "/halls/neon-sky/entry.jpg",
                fallbackImage: "https://images.unsplash.com/photo-1566417713940-db791f46b99c?q=80&w=2096&auto=format&fit=crop",
                hotspots: [{ x: 50, y: 50, label: "Welcome Area", description: "Red carpet entrance." }],
                arrows: [{ x: 50, y: 50, label: "Enter Main Lounge", targetSceneId: "center", direction: "up" }]
            },
            center: {
                id: "center",
                image: "/halls/neon-sky/center.jpg",
                hotspots: [
                    { x: 20, y: 40, label: "DJ Console", description: "State-of-the-art sound system." },
                    { x: 80, y: 30, label: "VIP Pods", description: "Private seating areas." }
                ],
                arrows: [
                    { x: 20, y: 50, label: "Go to Bar", targetSceneId: "bar", direction: "left" },
                    { x: 80, y: 50, label: "Go to Stage", targetSceneId: "stage", direction: "right" },
                    { x: 50, y: 50, label: "Back to Entry", targetSceneId: "entry", direction: "down" }
                ]
            },
            bar: {
                id: "bar",
                image: "/halls/neon-sky/bar.jpg",
                hotspots: [{ x: 50, y: 50, label: "Premium Bar", description: "Fully stocked international spirits." }],
                arrows: [{ x: 50, y: 50, label: "Back to Center", targetSceneId: "center", direction: "down" }]
            },
            stage: {
                id: "stage",
                image: "/halls/neon-sky/stage.jpg",
                hotspots: [{ x: 50, y: 60, label: "Dance Floor", description: "LED reactive floor." }],
                arrows: [{ x: 50, y: 50, label: "Back to Center", targetSceneId: "center", direction: "down" }]
            }
        }
    },
    {
        id: "h4",
        name: "Rose Garden Terrace",
        location: "South Garden",
        capacity: 1500,
        price: 5500,
        type: "Wedding / Outdoor",
        image: "/halls/rose-garden/entry.jpg",
        panoramaImage: "/halls/rose-garden/center.jpg",
        isSparkle: false,
        // Multi-Scene Configuration
        scenes: {
            entry: {
                id: "entry",
                image: "/halls/rose-garden/entry.jpg",
                hotspots: [{ x: 50, y: 50, label: "Garden Gate", description: "Iron cast gate with floral arch." }],
                arrows: [{ x: 50, y: 50, label: "Enter Garden", targetSceneId: "center", direction: "up" }]
            },
            center: {
                id: "center",
                image: "/halls/rose-garden/center.jpg",
                hotspots: [
                    { x: 30, y: 50, label: "Gazebo", description: "Perfect for photo ops." },
                    { x: 60, y: 40, label: "Fountain", description: "Animated water features." }
                ],
                arrows: [
                    { x: 30, y: 50, label: "Go to Gazebo", targetSceneId: "gazebo", direction: "left" },
                    { x: 50, y: 50, label: "Back to Entry", targetSceneId: "entry", direction: "down" }
                ]
            },
            gazebo: {
                id: "gazebo",
                image: "/halls/rose-garden/gazebo.jpg",
                hotspots: [{ x: 50, y: 50, label: "Wedding Altar", description: "Seasonal flower decoration." }],
                arrows: [{ x: 50, y: 50, label: "Back to Garden", targetSceneId: "center", direction: "right" }]
            }
        }
    }
];

export default function HallsPage() {
    const [filter, setFilter] = useState("All");
    const [selected360Hall, setSelected360Hall] = useState<any>(null);
    const [user, setUser] = useState<any>(null);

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

    // Helper to get initial scene for viewer
    const getInitialScene = (hall: any) => {
        if (hall.scenes && hall.scenes.entry) {
            return hall.scenes.entry;
        }
        // Fallback for halls without multi-scene
        return {
            id: "main",
            image: hall.panoramaImage,
            hotspots: hall.hotspots || [],
            arrows: []
        };
    };

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
                <div>
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-6xl font-black tracking-tighter mb-4"
                    >
                        The <span className="text-primary italic">Portfolio</span>.
                    </motion.h1>
                    <p className="text-white/40 max-w-md font-medium leading-relaxed">
                        Select a venue that resonates with your vision. Every hall is 360-enabled for instant exploration.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    {["All", "Wedding", "Corporate", "Party"].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={cn(
                                "px-8 py-3 rounded-full text-sm font-bold border transition-all",
                                filter === cat ? "bg-white text-black border-white" : "glass border-white/10 text-white/40 hover:text-white"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Hall Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {ALL_HALLS.filter(h => filter === "All" || h.type.includes(filter)).map((hall, idx) => (
                    <HallCard
                        key={hall.id}
                        hall={hall}
                        index={idx}
                        user={user}
                        onOpen360={() => setSelected360Hall(hall)}
                    />
                ))}
            </div>

            {/* 360° Modal */}
            <AnimatePresence>
                {selected360Hall && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-6"
                        onClick={() => setSelected360Hall(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="w-full max-w-7xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <p className="text-primary text-xs font-black uppercase tracking-widest mb-1">
                                        {selected360Hall.location}
                                    </p>
                                    <h2 className="text-4xl font-black text-white">
                                        {selected360Hall.name}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setSelected360Hall(null)}
                                    className="w-14 h-14 glass rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all border border-white/10"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* 360° Viewer */}
                            <Hall360Viewer
                                initialScene={getInitialScene(selected360Hall)}
                                scenes={selected360Hall.scenes}
                            />

                            {/* Hall Info */}
                            <div className="mt-6 flex flex-wrap gap-6 items-center justify-between">
                                <div className="flex gap-8 text-white/60">
                                    <div className="flex items-center gap-2">
                                        <Users size={18} />
                                        <span className="text-sm font-bold">{selected360Hall.capacity} Guests</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin size={18} />
                                        <span className="text-sm font-bold">{selected360Hall.type}</span>
                                    </div>
                                </div>
                                {(!user || !user.role?.startsWith('ADMIN')) && (
                                    <Link
                                        href="/booking/new"
                                        className="bg-white text-black px-10 py-5 rounded-full flex items-center gap-3 hover:opacity-90 transition-all font-black shadow-xl"
                                    >
                                        <span>Book This Hall</span>
                                        <ArrowRight size={20} />
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function HallCard({ hall, index, user, onOpen360 }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group glass-card overflow-hidden border border-white/5 hover:border-white/20 transition-all"
        >
            <div className="relative h-80 overflow-hidden">
                <img
                    src={hall.image}
                    alt={hall.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {hall.isSparkle && (
                    <div className="absolute top-6 right-6 bg-primary text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl">
                        <Sparkles size={12} />
                        Top Rated
                    </div>
                )}

                <button className="absolute top-6 left-6 p-3 glass rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all">
                    <Heart size={18} />
                </button>

                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div>
                        <p className="text-primary text-[10px] font-black uppercase tracking-widest mb-1">{hall.location}</p>
                        <h3 className="text-3xl font-black text-white">{hall.name}</h3>
                    </div>
                    <div className="text-right">
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Starting from</p>
                        <p className="text-2xl font-black text-white">${hall.price}</p>
                    </div>
                </div>
            </div>

            <div className="p-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex gap-8 text-white/40">
                    <div className="flex items-center gap-2">
                        <Users size={16} />
                        <span className="text-xs font-bold">{hall.capacity} Guests</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span className="text-xs font-bold">{hall.type.split(" / ")[0]}</span>
                    </div>
                </div>

                <div className="flex gap-3 w-full md:w-auto">
                    <button
                        onClick={onOpen360}
                        className="flex-1 md:flex-none glass px-6 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/5 font-bold text-sm hover:border-primary/30 hover:shadow-[0_0_20px_rgba(199,164,255,0.3)]"
                    >
                        <Camera size={18} className="text-primary" />
                        360°
                    </button>
                    {(!user || !user.role?.startsWith('ADMIN')) && (
                        <Link href="/booking/new" className="flex-1 md:flex-none bg-white text-black px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-all font-black text-sm">
                            <span>Book Now</span>
                            <ArrowRight size={18} />
                        </Link>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
