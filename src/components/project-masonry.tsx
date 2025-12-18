"use client";

import { motion, Variants } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// ⚡️ CONFIGURATION
const LINKS = {
    codeclash: {
        live: "https://code-clash-bydhruv.vercel.app/",
        repo: "https://github.com/syntaxdsamurai/CodeClash"
    },
    sentinel: {
        live: "https://dhruv-sentinel.vercel.app/",
        repo: "https://github.com/syntaxdsamurai/sentinel-dashboard"
    },
    bullrun: {
        live: "https://bull-run-dashboard-by-dhruv.vercel.app/",
        repo: "https://github.com/syntaxdsamurai/BullRun-dashboard"
    }
};

// 🌪️ THE "INSANE" MASK REVEAL (Typed for Framer Motion)
const MASK_VARIANT: Variants = {
    hidden: {
        opacity: 0,
        y: 100,
        clipPath: "inset(20% 0% 20% 0% round 3rem)"
    },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
        transition: {
            duration: 1.1,
            delay: i * 0.15,
            ease: [0.25, 1, 0.5, 1],
        }
    })
};

export function ProjectMasonry() {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return <div className="h-[800px]" />;

    return (
        <section className="max-w-7xl mx-auto px-6 py-32 space-y-8 bg-background">

            {/* --- HEADER --- */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex items-end gap-4 mb-12"
            >
                <h2 className="font-heading text-5xl md:text-6xl font-bold text-foreground">
                    Selected Work
                </h2>
                <div className="pb-2 text-muted-foreground text-sm font-mono tracking-widest uppercase">
                    (2025 — Present)
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* --- 1. CODECLASH (Video Main Feature) --- */}
                <motion.div
                    custom={0}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={MASK_VARIANT}
                    whileHover={{ y: -5 }}
                    className="group col-span-1 md:col-span-2 relative aspect-video rounded-3xl overflow-hidden border border-border bg-card shadow-2xl"
                >
                    <video
                        key={resolvedTheme}
                        src={resolvedTheme === 'dark' ? "/projects/codeclash-dark.mp4" : "/projects/codeclash-light.mp4"}
                        autoPlay loop muted playsInline
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Content Container */}
                    <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <h3 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">CodeClash</h3>
                            <p className="text-muted-foreground max-w-lg mb-6">
                                Real-time Competitive Coding Arena. Built with Socket.IO for live 1v1 execution battles.
                            </p>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                <Link href={LINKS.codeclash.live} target="_blank">
                                    <Button className="rounded-full bg-primary text-primary-foreground hover:opacity-90 font-medium px-6">
                                        <ArrowUpRight className="w-4 h-4 mr-2" />
                                        Visit Live
                                    </Button>
                                </Link>
                                <Link href={LINKS.codeclash.repo} target="_blank">
                                    {/* 🏎️ HARD-CODED: Red Bull Yellow bg, Black text/icon on hover in Dark Mode */}
                                    <Button variant="outline" className="rounded-full border-foreground/20 text-foreground bg-background/40 backdrop-blur-md px-6 hover:bg-background hover:text-foreground dark:hover:bg-[#FEB800] dark:hover:text-black dark:hover:border-[#FEB800] transition-all">
                                        <Github className="w-4 h-4 mr-2" />
                                        Source
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* --- 2. SENTINEL (Dashboard) --- */}
                <motion.div
                    custom={1}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={MASK_VARIANT}
                    whileHover={{ y: -5 }}
                    className="group col-span-1 relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-border bg-card"
                >
                    <Image
                        key={`sentinel-${resolvedTheme}`}
                        src={resolvedTheme === 'dark' ? "/projects/sentinel-dark.png" : "/projects/sentinel-light.png"}
                        alt="Sentinel Dashboard"
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/60 backdrop-blur-[2px]">
                        <h3 className="text-2xl font-bold text-foreground mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            Sentinel Dashboard
                        </h3>
                        <div className="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                            <Link href={LINKS.sentinel.live} target="_blank">
                                <Button className="rounded-full bg-primary text-primary-foreground hover:opacity-90 px-6">
                                    <ArrowUpRight className="w-4 h-4 mr-2" />
                                    Visit
                                </Button>
                            </Link>
                            <Link href={LINKS.sentinel.repo} target="_blank">
                                {/* 🏎️ HARD-CODED: Red Bull Yellow bg, Black text/icon on hover in Dark Mode */}
                                <Button variant="outline" className="rounded-full border-foreground/20 text-foreground bg-background/10 px-6 hover:bg-background hover:text-foreground dark:hover:bg-[#FEB800] dark:hover:text-black dark:hover:border-[#FEB800] transition-all">
                                    <Github className="w-4 h-4 mr-2" />
                                    Code
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Badge Label */}
                    <div className="absolute bottom-6 left-6 px-4 py-2 bg-card/90 backdrop-blur border border-border rounded-full text-sm font-medium text-foreground shadow-lg group-hover:opacity-0 transition-opacity duration-300">
                        Sentinel: Infrastructure Monitor
                    </div>
                </motion.div>

                {/* --- 3. BULLRUN (Fintech) --- */}
                <motion.div
                    custom={2}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={MASK_VARIANT}
                    whileHover={{ y: -5 }}
                    className="group col-span-1 relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-border bg-card"
                >
                    <Image
                        key={`bullrun-${resolvedTheme}`}
                        src={resolvedTheme === 'dark' ? "/projects/bullrun-dark.png" : "/projects/bullrun-light.png"}
                        alt="BullRun Exchange"
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/60 backdrop-blur-[2px]">
                        <h3 className="text-2xl font-bold text-foreground mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            BullRun Exchange
                        </h3>
                        <div className="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                            <Link href={LINKS.bullrun.live} target="_blank">
                                <Button className="rounded-full bg-primary text-primary-foreground hover:opacity-90 px-6">
                                    <ArrowUpRight className="w-4 h-4 mr-2" />
                                    Visit
                                </Button>
                            </Link>
                            <Link href={LINKS.bullrun.repo} target="_blank">
                                {/* 🏎️ HARD-CODED: Red Bull Yellow bg, Black text/icon on hover in Dark Mode */}
                                <Button variant="outline" className="rounded-full border-foreground/20 text-foreground bg-background/10 px-6 hover:bg-background hover:text-foreground dark:hover:bg-[#FEB800] dark:hover:text-black dark:hover:border-[#FEB800] transition-all">
                                    <Github className="w-4 h-4 mr-2" />
                                    Code
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Badge Label */}
                    <div className="absolute bottom-6 left-6 px-4 py-2 bg-card/90 backdrop-blur border border-border rounded-full text-sm font-medium text-foreground shadow-lg group-hover:opacity-0 transition-opacity duration-300">
                        BullRun: Crypto Exchange
                    </div>
                </motion.div>

            </div>
        </section>
    );
}