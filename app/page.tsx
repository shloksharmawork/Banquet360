"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Camera, Heart, Briefcase, Music } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Hall360Viewer from "@/components/Hall360Viewer";

type EventContext = "default" | "wedding" | "corporate" | "party";

export default function HomePage() {
  const [context, setContext] = useState<EventContext>("default");

  useEffect(() => {
    document.documentElement.setAttribute("data-context", context);
  }, [context]);

  const contexts = [
    { id: "wedding", label: "Wedding", icon: Heart, color: "text-rose-400" },
    { id: "corporate", label: "Corporate", icon: Briefcase, color: "text-blue-400" },
    { id: "party", label: "Party", icon: Music, color: "text-fuchsia-400" },
  ] as const;

  return (
    <div className="relative w-full overflow-hidden transition-colors duration-700">
      {/* Dynamic Background Glows */}
      <AnimatePresence mode="wait">
        <motion.div
          key={context}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className={cn(
            "absolute top-[-10%] left-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full opacity-30",
            context === "wedding" && "bg-yellow-500",
            context === "corporate" && "bg-blue-600",
            context === "party" && "bg-pink-600",
            context === "default" && "bg-primary"
          )} />
          <div className={cn(
            "absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full opacity-30",
            context === "wedding" && "bg-orange-300",
            context === "corporate" && "bg-slate-500",
            context === "party" && "bg-purple-600",
            context === "default" && "bg-accent"
          )} />
        </motion.div>
      </AnimatePresence>

      <section className="relative z-10 px-6 py-20 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Context Switcher Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1 p-1 glass rounded-full border border-white/10 mb-8"
        >
          {contexts.map((ctx) => (
            <button
              key={ctx.id}
              onClick={() => setContext(ctx.id === context ? "default" : ctx.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-full transition-all duration-300",
                context === ctx.id ? "bg-white text-black shadow-xl" : "text-white/60 hover:text-white"
              )}
            >
              <ctx.icon size={16} className={context === ctx.id ? "text-black" : ctx.color} />
              <span className="text-sm font-bold">{ctx.label}</span>
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-white/20 mb-8"
        >
          <Sparkles size={16} className="text-primary" />
          <span className="text-sm font-medium text-white/80">
            {context === "wedding" ? "Royal Wedding Collections" :
              context === "corporate" ? "Professional Venue Solutions" :
                context === "party" ? "Dynamic Celebration Hub" :
                  "Premium Hall Discovery Engine"}
          </span>
        </motion.div>

        <motion.h1
          key={`title-${context}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[1]"
        >
          {context === "wedding" ? "A Royal Start to " :
            context === "corporate" ? "Elevate Your " :
              context === "party" ? "Unleash the " :
                "Experience your "}
          <br />
          <span className="bg-gradient-to-r from-primary via-white to-accent bg-clip-text text-transparent italic">
            {context === "wedding" ? "Forever." :
              context === "corporate" ? "Business Standards." :
                context === "party" ? "Vibe Tonight." :
                  "event, before it happens."}
          </span>
        </motion.h1>

        <motion.p
          key={`desc-${context}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mb-12"
        >
          {context === "wedding" ? "Discover venues that tell your love story. From floral gardens to crystal ballrooms." :
            context === "corporate" ? "Find the perfect balance of technology and elegance for your next conference." :
              context === "party" ? "High-energy spaces with state-of-the-art lighting and immersive acoustics." :
                "Banquet360 brings you the most luxurious event spaces with immersive 360-degree tours and AI planning."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 mb-20"
        >
          <Link href="/halls" className="group flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            <span>START 360 TOUR</span>
            <Camera size={20} className="group-hover:rotate-12 transition-transform" />
          </Link>
          <Link href="/booking/new" className="flex items-center gap-3 glass px-10 py-5 rounded-full font-bold border border-white/20 hover:border-white transition-all">
            <span>RESERVE SPACE</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>

        {/* 360 Viewer Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-accent/20 blur-3xl opacity-50" />
          <Hall360Viewer
            initialScene={{
              id: "hero",
              image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2096&auto=format&fit=crop",
              hotspots: [],
              arrows: []
            }}
          />

          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="glass px-8 py-6 rounded-[32px] border border-white/10 text-left flex-1 w-full md:w-auto">
              <p className="text-primary text-xs font-black uppercase tracking-[0.2em] mb-2">Selected Venue</p>
              <h4 className="text-3xl font-black">The Grand Crystal Ballroom</h4>
              <p className="text-white/40 mt-2 text-sm leading-relaxed">Experience a seamless blend of traditional luxury and modern technology in our flagship hall.</p>
            </div>

            <div className="flex gap-4">
              <div className="glass px-8 py-6 rounded-[32px] border border-white/10 text-center">
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">Capacity</p>
                <p className="text-xl font-bold">1,200+</p>
              </div>
              <div className="glass px-8 py-6 rounded-[32px] border border-white/10 text-center">
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">Rating</p>
                <p className="text-xl font-bold text-yellow-500">4.9/5</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
