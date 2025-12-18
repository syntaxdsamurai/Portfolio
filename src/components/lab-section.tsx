"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Cpu, Globe, Database, Cloud, Code2, Layers, Terminal, Loader2, MousePointer2
} from "lucide-react";

const EASE_CUSTOM = [0.21, 0.47, 0.32, 0.98] as const;

const NODES = [
    { id: "sys", label: "System Design", icon: Database, x: 50, y: 50, desc: "The Core. Architecting distributed systems & data flow." },
    { id: "dsa", label: "Algorithms", icon: Cpu, x: 25, y: 25, desc: "Optimizing Time/Space complexity." },
    { id: "java", label: "Java Core", icon: Code2, x: 15, y: 50, desc: "Backend logic & multi-threading." },
    { id: "cpp", label: "C++", icon: Terminal, x: 35, y: 15, desc: "Low-level memory management." },
    { id: "next", label: "Next.js 14", icon: Globe, x: 75, y: 50, desc: "Full-stack React framework." },
    { id: "ts", label: "TypeScript", icon: Code2, x: 80, y: 25, desc: "Scalable application architecture." },
    { id: "aws", label: "AWS", icon: Cloud, x: 65, y: 80, desc: "Cloud infrastructure & deployment." },
    { id: "devops", label: "DevOps", icon: Layers, x: 50, y: 85, desc: "CI/CD, Docker & Kubernetes." },
    { id: "python", label: "Python", icon: Code2, x: 35, y: 80, desc: "Automation & data processing." },
];

const CONNECTIONS = [
    { from: "sys", to: "dsa" },
    { from: "sys", to: "java" },
    { from: "sys", to: "next" },
    { from: "sys", to: "aws" },
    { from: "sys", to: "devops" },
    { from: "sys", to: "python" },
    { from: "dsa", to: "java" },
    { from: "dsa", to: "python" },
    { from: "dsa", to: "cpp" },
    { from: "next", to: "ts" },
    { from: "ts", to: "dsa" },
    { from: "aws", to: "devops" },
    { from: "devops", to: "python" }
];

export function LabSection() {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    return (
        <section className="relative py-32 px-6 border-t border-border bg-background/50 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: EASE_CUSTOM }}
                    className="space-y-8 z-10"
                >
                    <h2 className="font-heading text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                        The Progression <br/> Lab
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed max-w-md font-light italic">
                        An interconnected map of technical evolution. Every node represents a core competency, wired into a central Architecture.
                    </p>

                    {/* 🚀 FIXED: Hover Yellow only in Dark Mode. Light mode stays Primary Red. */}
                    <div className="group/focus inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-border bg-card/30 backdrop-blur-xl shadow-sm transition-all duration-300">
                        <Loader2 className="w-5 h-5 text-primary dark:group-hover/focus:text-[#FEB800] animate-spin transition-colors duration-300" />
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Current Focus</span>
                            <span className="text-sm font-semibold text-foreground dark:group-hover/focus:text-[#FEB800] transition-colors duration-300">Scalable Systems</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.2, ease: EASE_CUSTOM }}
                    className="relative h-[550px] w-full bg-card/40 rounded-[3rem] border border-border shadow-2xl overflow-hidden group select-none transition-all duration-700 hover:shadow-primary/5"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.05),transparent_70%)]" />

                    <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                         style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px', color: 'hsl(var(--muted-foreground))' }}
                    />

                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        {CONNECTIONS.map((conn, i) => {
                            const start = NODES.find(n => n.id === conn.from)!;
                            const end = NODES.find(n => n.id === conn.to)!;
                            const isActive = hoveredNode === conn.from || hoveredNode === conn.to;

                            return (
                                <motion.line
                                    key={i}
                                    x1={`${start.x}%`} y1={`${start.y}%`}
                                    x2={`${end.x}%`} y2={`${end.y}%`}
                                    stroke="currentColor"
                                    animate={{
                                        opacity: isActive ? 0.6 : 0.1,
                                        strokeWidth: isActive ? 2 : 1,
                                    }}
                                    className={cn(
                                        "transition-colors duration-500",
                                        isActive ? "text-primary" : "text-muted-foreground"
                                    )}
                                />
                            );
                        })}
                    </svg>

                    <div className="absolute top-10 right-10 z-30 text-right pointer-events-none">
                        <AnimatePresence mode="wait">
                            {hoveredNode ? (
                                <motion.div
                                    key="info"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="space-y-1"
                                >
                                    {/* 🚀 FIXED: Label turns Yellow ONLY in Dark Mode. Stays Primary in Light. */}
                                    <div className="text-xs font-bold text-primary dark:text-[#FEB800] uppercase tracking-widest">
                                        {NODES.find(n => n.id === hoveredNode)?.label}
                                    </div>
                                    <p className="text-[10px] text-muted-foreground max-w-[150px] ml-auto leading-relaxed font-mono uppercase tracking-tighter">
                                        {NODES.find(n => n.id === hoveredNode)?.desc}
                                    </p>
                                </motion.div>
                            ) : (
                                <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-end gap-2 text-muted-foreground">
                                    <span className="text-[10px] font-bold tracking-widest uppercase italic">Interact</span>
                                    <MousePointer2 className="w-3 h-3 animate-bounce" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {NODES.map((node) => (
                        <motion.div
                            key={node.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-none z-20"
                            style={{ left: `${node.x}%`, top: `${node.y}%` }}
                            onMouseEnter={() => setHoveredNode(node.id)}
                            onMouseLeave={() => setHoveredNode(null)}
                        >
                            <motion.div
                                className={cn(
                                    "relative flex items-center justify-center w-14 h-14 rounded-2xl border transition-all duration-500 shadow-sm",
                                    hoveredNode === node.id
                                        ? "bg-foreground border-primary scale-110 shadow-2xl"
                                        : "bg-card/80 border-border backdrop-blur-md"
                                )}
                                style={{
                                    opacity: hoveredNode && hoveredNode !== node.id && !CONNECTIONS.some(c => (c.from === hoveredNode && c.to === node.id) || (c.to === hoveredNode && c.from === node.id)) ? 0.3 : 1
                                }}
                            >
                                <node.icon className={cn(
                                    "w-6 h-6 transition-colors duration-300",
                                    hoveredNode === node.id ? "text-background" : "text-foreground"
                                )} />
                            </motion.div>

                            <span className={cn(
                                "absolute -bottom-7 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 whitespace-nowrap",
                                hoveredNode === node.id ? "opacity-100 translate-y-0 text-foreground" : "opacity-0 -translate-y-2"
                            )}>
                                {node.label}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}