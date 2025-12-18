"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

function cn(...classes: (string | boolean | undefined)[]) {
    return classes.filter(Boolean).join(" ");
}

export function RedBullHero() {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    const { scrollYProgress } = useScroll();
    // Subtle parallax shift for the car
    const yCar = useTransform(scrollYProgress, [0.8, 1], [0, -40]);

    useEffect(() => setMounted(true), []);

    if (!mounted) return <div className="h-[40vh] md:h-[60vh] bg-background" />;

    const isDark = resolvedTheme === 'dark';

    return (
        <section className="relative w-full h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-background border-t border-border">

            {/* 🏎️ IMAGE LAYER */}
            <motion.div
                style={{ y: yCar }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src={isDark ? "/images/redbull-car-dark.jpg" : "/images/redbull-car-light.png"}
                    alt="RB21 Livery"
                    fill
                    className={cn(
                        "object-cover transition-all duration-1000",
                        /* 📱 MOBILE FIX: Center-right positioning often looks better for car side-profiles on small screens */
                        "object-center md:object-center",
                        isDark ? "opacity-50" : "opacity-90"
                    )}
                    priority
                />

                {/* 🏁 GRADIENTS */}
                <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

                {/* 🚀 LIGHT MODE FIX: Clouding removed for light mode */}
                {isDark && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,hsl(var(--background))_100%)] opacity-70" />
                )}
            </motion.div>

            {/* 📝 TEXT LAYER */}
            <div className="relative z-10 w-full max-w-7xl px-6 md:px-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-start"
                >
                    {/* Minimal Single Line Text */}
                    <p className={cn(
                        "text-[9px] md:text-[10px] font-mono uppercase tracking-[0.3em] md:tracking-[0.4em]",
                        isDark ? "text-muted-foreground" : "text-black/80 font-bold"
                    )}>
                        {isDark ? "Inspired by rb 21 livery" : "inspired by rb 21 livery (suzuka)"}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}