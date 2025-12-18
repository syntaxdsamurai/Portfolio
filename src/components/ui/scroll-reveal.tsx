"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
    children: ReactNode;
    delay?: number;
    width?: "fit-content" | "100%";
}

export function ScrollReveal({ children, delay = 0, width = "100%" }: ScrollRevealProps) {
    return (
        <div style={{ position: "relative", width, overflow: "visible" }}>
            <motion.div
                /* 🚀 This handles the entrance animation only.
                   The colors are inherited from the children
                   which we have already variablized. */
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                    duration: 0.9,
                    delay: delay,
                    ease: [0.21, 0.47, 0.32, 0.98]
                }}
            >
                {children}
            </motion.div>
        </div>
    );
}