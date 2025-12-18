"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const TECH_STACK = [
    { name: "JAVA", color: "hover:text-orange-500" },
    { name: "NEXT.JS 14", color: "hover:text-foreground" },
    { name: "TYPESCRIPT", color: "hover:text-blue-500" },
    { name: "DOCKER", color: "hover:text-blue-400" },
    { name: "AWS", color: "hover:text-yellow-500" },
    { name: "MONGODB", color: "hover:text-green-500" },
    { name: "SYSTEM DESIGN", color: "hover:text-purple-500" },
];

export function KineticLoop() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Create a triple copy of the list to ensure seamless looping
    const loopItems = [...TECH_STACK, ...TECH_STACK, ...TECH_STACK];

    return (
        <div
            ref={containerRef}
            className="relative w-full overflow-hidden py-12 border-y border-border bg-background/50 backdrop-blur-sm z-30"
        >
            {/* The Infinite Track */}
            <div className="flex w-max animate-infinite-scroll hover:[animation-play-state:paused]">
                {loopItems.map((tech, index) => (
                    <div
                        key={index}
                        className={cn(
                            "relative px-8 md:px-12 text-5xl md:text-8xl font-heading font-bold tracking-tighter transition-colors duration-300 cursor-default select-none",
                            "text-transparent stroke-text hover:stroke-0 hover:opacity-100",
                            tech.color
                        )}
                        style={{
                            /* 🚀 Swapped border for muted-foreground for better contrast */
                            WebkitTextStroke: "1px hsl(var(--muted-foreground))",
                        }}
                    >
                        {tech.name}
                    </div>
                ))}
            </div>

            <style jsx global>{`
                @keyframes infinite-scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-33.33%); }
                }
                .animate-infinite-scroll {
                    animation: infinite-scroll 20s linear infinite;
                }
                .stroke-text {
                    /* Ensures the stroke uses the color defined in the inline style */
                    -webkit-text-stroke: 1px inherit;
                }
            `}</style>
        </div>
    );
}