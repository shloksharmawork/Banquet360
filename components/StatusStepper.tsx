"use client";

import { motion } from "framer-motion";
import { Check, Clock, ShieldCheck, CreditCard, Star, FileSearch } from "lucide-react";
import { BookingStatus } from "@/lib/statuses";
import { cn } from "@/lib/utils";

interface StatusStepperProps {
    currentStatus: BookingStatus;
}

export default function StatusStepper({ currentStatus }: StatusStepperProps) {
    const steps = [
        { id: BookingStatus.PENDING, label: "Submitted", icon: Clock },
        { id: BookingStatus.VERIFIED_ADMIN1, label: "Admin 1 Verified", icon: FileSearch },
        { id: BookingStatus.TECHNICAL_CHECK_ADMIN2, label: "Admin 2 Technical", icon: ShieldCheck },
        { id: BookingStatus.PAYMENT_REQUESTED, label: "Payment Needed", icon: CreditCard },
        { id: BookingStatus.APPROVED_ADMIN3, label: "Final Approved", icon: Star },
    ];

    const getCurrentStepIndex = () => {
        const index = steps.findIndex(s => s.id === currentStatus);
        return index === -1 ? 0 : index;
    };

    const currentIndex = getCurrentStepIndex();

    return (
        <div className="w-full py-12 px-4">
            <div className="relative flex justify-between max-w-4xl mx-auto">
                {/* Progress Bar Background */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2" />

                {/* Animated Progress Bar */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
                    className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-primary to-accent -translate-y-1/2 shadow-[0_0_15px_rgba(var(--primary),0.5)]"
                />

                {steps.map((step, idx) => {
                    const isCompleted = idx < currentIndex;
                    const isCurrent = idx === currentIndex;
                    const Icon = step.icon;

                    return (
                        <div key={step.id} className="relative z-10 flex flex-col items-center group">
                            <motion.div
                                initial={false}
                                animate={{
                                    scale: isCurrent ? 1.2 : 1,
                                    backgroundColor: isCompleted || isCurrent ? "rgba(255,255,255,1)" : "rgba(20,20,20,1)"
                                }}
                                className={cn(
                                    "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500 shadow-2xl",
                                    isCompleted || isCurrent ? "border-white" : "border-white/10"
                                )}
                            >
                                {isCompleted ? (
                                    <Check size={20} className="text-black font-bold" />
                                ) : (
                                    <Icon size={20} className={cn(isCurrent ? "text-black" : "text-white/40")} />
                                )}
                            </motion.div>

                            <div className="absolute top-16 text-center w-32">
                                <p className={cn(
                                    "text-[10px] uppercase font-black tracking-widest transition-all",
                                    isCurrent ? "text-white" : "text-white/30"
                                )}>
                                    {step.label}
                                </p>
                            </div>

                            {/* Status Glow for current step */}
                            {isCurrent && (
                                <div className="absolute top-0 left-0 w-12 h-12 rounded-full bg-primary/30 blur-xl animate-pulse -z-10" />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
