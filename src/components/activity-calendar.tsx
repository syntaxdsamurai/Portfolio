"use client";

import { GitHubCalendar } from 'react-github-calendar';
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Github, ExternalLink, Sparkles, History, Flame, Snowflake, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ActivityCalendar() {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    const contributionCount = 49;
    const isIce = contributionCount < 50;
    const isHot = contributionCount > 100;

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    const calendarTheme = {
        light: ['#f0f0f0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
        dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
    };

    return (
        <section className="max-w-7xl mx-auto px-6 py-24 bg-background">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* --- LEFT TILE: THE CALENDAR + ANIMATED STATUS --- */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="lg:col-span-8 relative rounded-[2.5rem] border border-border bg-card p-8 md:p-10 flex flex-col justify-between overflow-hidden group transition-all"
                >

                    <div className="flex items-center justify-between mb-8">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <Activity className="w-3 h-3 text-muted-foreground" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Activity Monitor</span>
                            </div>
                            <h4 className="text-2xl font-heading font-bold text-foreground">
                                Commit History
                            </h4>
                        </div>

                        <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-muted-foreground bg-muted px-3 py-1.5 rounded-lg border border-border">
                            <span>Less</span>
                            <div className="flex gap-1">
                                {calendarTheme.dark.map((c, i) => (
                                    <div key={i} className="w-2.5 h-2.5 rounded-[2px]" style={{ backgroundColor: c }} />
                                ))}
                            </div>
                            <span>More</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-center w-full py-4 relative">
                        <div className="w-full flex justify-center scale-[1.05] md:scale-110 lg:scale-[1.15] origin-center">
                            <GitHubCalendar
                                username="syntaxdsamurai"
                                transformData={(data: any[]) => data.slice(-112)}
                                theme={calendarTheme}
                                colorScheme={resolvedTheme === 'dark' ? 'dark' : 'light'}
                                fontSize={12}
                                blockSize={12}
                                blockMargin={4}
                                showWeekdayLabels={false}
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                        <div className="flex items-center gap-4">
                            <div className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-tighter transition-all duration-500",
                                isIce ? "bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]" :
                                    isHot ? "bg-orange-500/10 text-orange-500 border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.1)]" :
                                        "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                            )}>
                                {isIce ? (
                                    <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                                        <Snowflake className="w-3 h-3" />
                                    </motion.div>
                                ) : (
                                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                                        <Flame className="w-3 h-3" />
                                    </motion.div>
                                )}
                                <span>{isIce ? "Chilled Mode" : isHot ? "On Fire" : "Steady Flow"}</span>
                            </div>
                            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em] hidden md:block">
                                {contributionCount} commits detected
                            </span>
                        </div>

                        <div className="flex -space-x-2">
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
                                    className={cn(
                                        "w-2 h-2 rounded-full border border-background",
                                        isIce ? "bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" :
                                            isHot ? "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]" :
                                                "bg-emerald-500"
                                    )}
                                />
                            ))}
                        </div>
                    </div>

                    <style jsx global>{`
                        .react-activity-calendar__footer {
                            display: none !important;
                        }
                    `}</style>
                </motion.div>

                {/* --- RIGHT TILE: BRANDING --- */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
                    className="lg:col-span-4 relative group overflow-hidden rounded-[2.5rem] border border-border bg-card p-8 flex flex-col justify-between transition-all min-h-[380px] hover:shadow-2xl"
                >

                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.08),transparent_70%)]" />

                    <div className="relative z-10 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Open Source</span>
                        <h3 className="text-3xl font-heading font-bold tracking-tighter text-foreground">
                            My <br/> Profile
                        </h3>
                    </div>

                    <div className="relative flex justify-center items-center">
                        <div className="relative">
                            {/* 🚀 FIXED: Hover turns Cat to Red Bull Yellow (#FEB800) ONLY in Dark Mode */}
                            <Github
                                size={110}
                                className="text-muted/50 group-hover:text-primary/50 dark:group-hover:text-[#FEB800] transition-all duration-700 group-hover:scale-110 group-hover:-rotate-3"
                            />
                            <motion.div
                                animate={{ y: [0, -8, 0], opacity: [0, 1, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -top-2 -right-2"
                            >
                                <Sparkles className="text-primary w-6 h-6" />
                            </motion.div>
                        </div>
                    </div>

                    <div className="space-y-4 relative z-10">
                        <div className="text-center">
                            <p className="text-sm font-mono text-muted-foreground tracking-tight">@syntaxdsamurai</p>
                        </div>
                        <a
                            href="https://github.com/syntaxdsamurai"
                            target="_blank"
                            className="w-full py-4 bg-foreground text-background rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-lg"
                        >
                            View Profile <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}