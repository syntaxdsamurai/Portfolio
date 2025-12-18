"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const EASE_IMPACT = [0.33, 1, 0.68, 1] as const;

export function ImpactLoader({ onComplete }: { onComplete: () => void }) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            onComplete();
        }, 850); // Fast, aggressive, and snappy

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    /* 🚀 Variablized bg-background */
                    className="fixed inset-0 z-[500] flex items-center justify-center bg-background overflow-hidden"
                    exit={{
                        opacity: 0,
                        transition: { duration: 0.2 }
                    }}
                >
                    {/* 1. BACKGROUND GRID RIPPLE */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.1 }}
                        className="absolute inset-0 z-0"
                        style={{
                            /* 🚀 Points to primary variable via HSL for the grid dots */
                            backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
                            backgroundSize: '32px 32px'
                        }}
                    />

                    <div className="relative flex items-center justify-center">
                        {/* 2. THE DROPPER (The "Plug") */}
                        {/* 2. THE DROPPER (The "Plug") */}
                        <motion.div
                            initial={{ y: -600 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.4, ease: [0.45, 0, 0.55, 1] }}
                            className="z-20 flex flex-col items-center"
                        >
                            {/* Vertical "Wire" */}
                            <div className="w-[2px] h-[300px] bg-gradient-to-t from-primary to-transparent" />

                            {/* The Node/Square */}
                            <div className="w-6 h-6 bg-primary rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_30px_hsl(var(--primary)/0.6)]">
                                {/* 🚀 RB16B YELLOW: Hard-coded for Dark Mode with a matching glow */}
                                <div className="w-2 h-2 bg-primary-foreground dark:bg-[#FEB800] rounded-full animate-pulse dark:shadow-[0_0_8px_#FEB800]" />
                            </div>
                        </motion.div>

                        {/* 3. THE SHOCKWAVE (On Impact) */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 4, opacity: [0, 1, 0] }}
                            transition={{ delay: 0.35, duration: 0.5, ease: "easeOut" }}
                            className="absolute z-10 w-64 h-64 border-2 border-primary/50 rounded-full"
                        />

                        {/* 4. TECHNICAL DATA FLASH */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ delay: 0.4, duration: 0.3 }}
                            className="absolute top-12 font-mono text-[10px] text-primary tracking-[0.5em] whitespace-nowrap"
                        >
                            DHRUV_SAINI_INIT //
                        </motion.div>
                    </div>

                    {/* 5. LIGHT FLASH (To hide the Hero transition) */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.4, 0] }}
                        transition={{ delay: 0.4, duration: 0.4 }}
                        className="absolute inset-0 bg-primary pointer-events-none mix-blend-overlay"
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}