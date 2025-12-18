"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
    FileUser, ArrowUpRight, Cloud, Terminal,
    Cpu, Braces, Timer, Database, Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

function cn(...classes: (string | boolean | undefined)[]) {
    return classes.filter(Boolean).join(" ");
}

const TECH_ICONS = [
    { Icon: Braces, label: "Syntax & Logic" },
    { Icon: Cloud, label: "Cloud Systems" },
    { Icon: Database, label: "System Design" },
    { Icon: Globe, label: "Distributed Web" }
];

export function HeroSection() {
    const [mounted, setMounted] = useState(false);
    const [iconIndex, setIconIndex] = useState(0);

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

    const glassX = useTransform(mouseX, [-500, 500], [-15, 15]);
    const glassY = useTransform(mouseY, [-500, 500], [-15, 15]);
    const glassRotateX = useTransform(mouseY, [-500, 500], [8, -8]);
    const glassRotateY = useTransform(mouseX, [-500, 500], [-8, 8]);

    const duck1X = useTransform(mouseX, [-500, 500], [50, -50]);
    const duck1Y = useTransform(mouseY, [-500, 500], [100, -100]);
    const duck2X = useTransform(mouseX, [-500, 500], [-80, 80]);
    const duck2Y = useTransform(mouseY, [-500, 500], [40, -40]);

    useEffect(() => {
        setMounted(true);
        const interval = setInterval(() => {
            setIconIndex((prev) => (prev + 1) % TECH_ICONS.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    if (!mounted) return <div className="min-h-screen bg-background" />;

    const CurrentTech = TECH_ICONS[iconIndex];

    return (
        <section
            onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                x.set(e.clientX - rect.left - rect.width / 2);
                y.set(e.clientY - rect.top - rect.height / 2);
            }}
            className="relative min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 md:px-20 py-20 overflow-hidden bg-background"
        >
            {/* --- LEFT SIDE: IDENTITY & TILES --- */}
            <div className="flex-1 space-y-10 z-10">
                <div className="space-y-6">
                    {/* 🚀 HARD-CODED: Red Bull Yellow (#FEB800) for Dark Mode identity tag */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-3 text-primary dark:text-[#FEB800] font-mono text-xs uppercase tracking-[0.4em]"
                    >
                        <span className="w-8 h-[1px] bg-primary dark:bg-[#FEB800]" />
                        Dhruv Saini
                    </motion.div>

                    <h1 className="text-[14vw] lg:text-[8.5vw] font-heading font-bold leading-[0.8] tracking-tighter text-foreground">
                        <span className="block overflow-hidden pb-2">
                            <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease: EASE_PREMIUM }} className="block">DHRUV</motion.span>
                        </span>
                        <span className="block overflow-hidden">
                            <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.2, ease: EASE_PREMIUM }} className="block">SAINI</motion.span>
                        </span>
                    </h1>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex gap-4">
                        <a href="/documents/resume.pdf" target="_blank">
                            <Button className="rounded-2xl bg-foreground text-background hover:scale-105 transition-all px-6 h-12 font-bold shadow-xl group">
                                <FileUser className="w-4 h-4 mr-2" /> Resume.pdf
                                <ArrowUpRight className="w-3 h-3 ml-2 opacity-50 group-hover:opacity-100 transition-opacity" />
                            </Button>
                        </a>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                    <CertTile title="OCI DevOps Professional" issuer="Oracle" href="/documents/oracle-DevOps.pdf" delay={0.6} />
                    <CertTile title="OCI Foundations Associate" issuer="Oracle" href="/documents/oracle-foundations.pdf" delay={0.7} />
                    <CertTile title="AWS Solutions Architect" issuer="In Progress" href="#" delay={0.8} isPursuing />
                </div>
            </div>

            {/* --- RIGHT SIDE: GLASS PANEL & ORBITING DUCKS --- */}
            <div className="flex-1 relative w-full h-[600px] flex items-center justify-center">

                {/* THE "PLANET" (Refined Glass) */}
                <motion.div
                    style={{
                        x: glassX,
                        y: glassY,
                        rotateX: glassRotateX,
                        rotateY: glassRotateY,
                        transformStyle: "preserve-3d"
                    }}
                    className={cn(
                        "relative z-20 w-80 h-[500px] rounded-[4rem] border border-white/20 shadow-2xl flex flex-col items-center justify-between p-12 overflow-hidden",
                        "bg-gradient-to-br from-white/[0.08] to-transparent backdrop-blur-md"
                    )}
                >
                    {/* Shine Effect Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent pointer-events-none" />

                    <div className="w-full flex justify-between opacity-30 text-foreground">
                        <Terminal size={18} />
                        <Cpu size={18} />
                    </div>

                    <div className="relative flex flex-col items-center gap-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={iconIndex}
                                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 1.1, rotate: 10 }}
                                transition={{ duration: 0.8, ease: EASE_PREMIUM }}
                                className="text-primary"
                            >
                                <CurrentTech.Icon size={80} strokeWidth={1.2} />
                            </motion.div>
                        </AnimatePresence>
                        <div className="text-center h-4">
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={iconIndex}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground"
                                >
                                    {CurrentTech.label}
                                </motion.p>
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="w-full flex justify-center pb-4">
                        <span className="text-[110px] font-bold text-foreground/[0.03] select-none leading-none tracking-tighter italic">25</span>
                    </div>
                </motion.div>

                {/* --- DUCK ORBITS (Thin Glass) --- */}
                {[
                    { style: { x: duck1X, y: duck1Y }, rot: 360, dur: 15, trans: "-translate-x-44" },
                    { style: { x: duck2X, y: duck2Y }, rot: -360, dur: 25, trans: "translate-x-40" }
                ].map((duck, i) => (
                    <motion.div
                        key={i}
                        style={duck.style}
                        animate={{ rotate: duck.rot }}
                        transition={{ duration: duck.dur, repeat: Infinity, ease: "linear" }}
                        className="absolute z-30 pointer-events-none"
                    >
                        <div className={cn(
                            "p-3 rounded-full border border-white/20 shadow-xl backdrop-blur-sm bg-white/10",
                            duck.trans
                        )}>
                            <div className="text-xl">🐤</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

function CertTile({ title, issuer, href, delay, isPursuing }: any) {
    return (
        <motion.a
            href={isPursuing ? undefined : href}
            target="_blank"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay, duration: 0.8, ease: EASE_PREMIUM }}
            className={cn(
                "group relative p-6 rounded-[2.5rem] border transition-all overflow-hidden h-full",
                "bg-card/40 backdrop-blur-sm border-border hover:border-primary hover:shadow-2xl",
                isPursuing && "opacity-60 grayscale cursor-not-allowed"
            )}
        >
            <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
                <div className="flex justify-between items-center">
                    <div className={cn(
                        "p-2.5 rounded-2xl",
                        isPursuing ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground shadow-lg"
                    )}>
                        {isPursuing ? <Timer size={18} className="animate-pulse" /> : <ArrowUpRight size={18} />}
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{issuer}</span>
                </div>
                <div>
                    <h4 className="text-base font-bold text-foreground leading-tight">{title}</h4>
                    {isPursuing && <p className="text-[9px] text-primary font-bold mt-1 uppercase tracking-tighter">Pursuing...</p>}
                </div>
            </div>
        </motion.a>
    );
}