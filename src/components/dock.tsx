"use client";

import { motion, useMotionValue, useTransform, MotionValue } from "framer-motion";
import { Github, Twitter, Linkedin, Mail, Instagram } from "lucide-react";
import { useRef } from "react";

// 🏎️ Standard merge helper to handle conditional classes
function cn(...classes: (string | boolean | undefined)[]) {
    return classes.filter(Boolean).join(" ");
}

function DockIcon({ icon: Icon, href, mouseX }: { icon: any, href: string, mouseX: MotionValue }) {
    const ref = useRef<HTMLAnchorElement>(null);

    const distance = useTransform(mouseX, (val) => {
        const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
        return val - bounds.x - bounds.width / 2;
    });

    const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
    const width = useTransform(widthSync, (val) => val);

    // 🚀 Check if this specific icon is the Mail icon
    const isMail = Icon === Mail;

    return (
        <motion.a
            ref={ref}
            href={href}
            target="_blank"
            style={{ width }}
            className={cn(
                "group aspect-square flex items-center justify-center rounded-full bg-card/40 border border-border backdrop-blur-md shadow-lg transition-colors duration-300",
                /* Standard hover is Red Bull Red (Primary) */
                "hover:bg-primary hover:border-primary",
                /* 🏎️ DARK MODE OVERRIDE: Mail icon turns Red Bull Yellow on hover */
                isMail && "dark:hover:bg-[#FEB800] dark:hover:border-[#FEB800]"
            )}
        >
            <Icon
                className={cn(
                    "w-5 h-5 text-muted-foreground transition-all duration-200 group-hover:scale-125",
                    /* Text/Icon becomes white on standard red hover */
                    "group-hover:text-primary-foreground",
                    /* 🚀 DARK MODE OVERRIDE: Icon becomes black on yellow hover for high contrast */
                    isMail && "dark:group-hover:text-black"
                )}
            />
        </motion.a>
    );
}

export function Dock() {
    const mouseX = useMotionValue(Infinity);

    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 mb-4">
            <div
                onMouseMove={(e) => mouseX.set(e.pageX)}
                onMouseLeave={() => mouseX.set(Infinity)}
                className="flex items-end gap-4 px-4 py-3 bg-card/50 backdrop-blur-xl border border-border rounded-2xl shadow-2xl"
            >
                <DockIcon mouseX={mouseX} icon={Github} href="https://github.com/syntaxdsamurai" />
                <DockIcon mouseX={mouseX} icon={Twitter} href="https://x.com/dhruvxdsaini" />
                <DockIcon mouseX={mouseX} icon={Linkedin} href="https://linkedin.com/in/dhruvxdsaini" />
                <DockIcon mouseX={mouseX} icon={Instagram} href="https://instagram.com/dhruvdsaini" />
                <DockIcon mouseX={mouseX} icon={Mail} href="mailto:dhruvsaini466@gmail.com" />
            </div>
        </div>
    );
}