"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Bot, BrainCircuit, TrendingUp, PieChart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function AIEventConcierge() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [messages, setMessages] = useState([
        { role: "assistant", text: "I am your AI Event Architect. Tell me about your event (type, guests, vibe) and I'll design the perfect space logic for you." }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async () => {
        if (!query.trim()) return;

        const newMsg = { role: "user", text: query };
        setMessages([...messages, newMsg]);
        setQuery("");
        setIsTyping(true);

        // Real Grok AI integration
        try {
            const chatMessages = messages.map(m => ({
                role: m.role as "user" | "assistant",
                content: m.text
            }));
            chatMessages.push({ role: "user", content: query });

            const res = await fetch("/api/ai/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: chatMessages }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Grok failed");

            setMessages(prev => [...prev, { role: "assistant", text: data.text }]);
        } catch (err: any) {
            setMessages(prev => [...prev, { role: "assistant", text: "I've hit a neural snag. Check your API key or connection!" }]);
            console.error(err);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            {/* Floating Trigger */}
            <motion.button
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(var(--primary),0.5)] z-[100] border-4 border-white/20"
            >
                <Bot size={32} className="text-black" />
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 rounded-full border-2 border-white/40"
                />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 100, x: 100 }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 100, x: 100 }}
                        className="fixed bottom-28 right-8 w-96 h-[500px] glass-card border border-white/20 z-[100] flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden"
                    >
                        {/* AI Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-primary/10 to-transparent">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-primary border border-primary/30">
                                    <BrainCircuit size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm">AI Event Concierge</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Neural Active</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-none">
                            {messages.map((m, i) => (
                                <div key={i} className={cn(
                                    "flex flex-col max-w-[85%]",
                                    m.role === "user" ? "ml-auto items-end" : "items-start"
                                )}>
                                    <div className={cn(
                                        "p-4 rounded-2xl text-sm font-medium",
                                        m.role === "user" ? "bg-white text-black" : "glass border border-white/10 text-white/80"
                                    )}>
                                        {m.text}
                                    </div>
                                    <span className="text-[8px] font-black uppercase tracking-widest text-white/20 mt-2 px-1">
                                        {m.role === "assistant" ? "AI Intelligence" : "Client Agent"}
                                    </span>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex items-center gap-2 text-primary">
                                    <Bot size={14} className="animate-bounce" />
                                    <span className="text-[10px] font-black uppercase tracking-widest animate-pulse">Processing Reality...</span>
                                </div>
                            )}
                        </div>

                        {/* AI Tolls mini bar */}
                        <div className="px-6 flex gap-2">
                            <AITool icon={TrendingUp} label="Theme Rec" />
                            <AITool icon={PieChart} label="Budget Ops" />
                        </div>

                        {/* Input Area */}
                        <div className="p-6">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                    placeholder="Ask the Concierge..."
                                    className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-4 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-primary/50 transition-all"
                                />
                                <button
                                    onClick={handleSend}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function AITool({ icon: Icon, label }: any) {
    return (
        <button className="flex-1 glass border border-white/10 rounded-lg py-2 flex flex-col items-center justify-center gap-1 hover:bg-white/5 transition-all">
            <Icon size={14} className="text-white/40" />
            <span className="text-[7px] font-black uppercase tracking-tighter text-white/30">{label}</span>
        </button>
    );
}
