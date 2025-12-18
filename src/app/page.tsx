"use client";

import { useState } from "react";
import { ImpactLoader } from "@/components/impact-loader";
import { HeroSection } from "@/components/hero-section";
import { KineticLoop } from "@/components/kinetic-loop";
import { ProjectMasonry } from "@/components/project-masonry";
import { LabSection } from "@/components/lab-section";
import { ActivityCalendar } from "@/components/activity-calendar";
import { RedBullHero } from "@/components/redbull-hero"; // 🏎️ New RB21 Section
import { Dock } from "@/components/dock";
import { Footer } from "@/components/footer";

export default function Home() {
    const [isLoading, setIsLoading] = useState(true);

    return (
        /* 🚀 Swapped selection:bg-indigo for selection:bg-primary/30 */
        <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary/30">

            {isLoading && (
                <ImpactLoader onComplete={() => setIsLoading(false)} />
            )}

            {!isLoading && (
                <div className="animate-in fade-in duration-1000">

                    {/* All these components are now modular and follow your globals.css */}
                    <HeroSection />

                    <div className="relative z-10">
                        <KineticLoop />
                    </div>

                    <ProjectMasonry />

                    <LabSection />

                    <ActivityCalendar />

                    {/* 🏎️ RB21 Inspired Section: Placed for maximum impact before footer */}
                    <RedBullHero />

                    {/* Aesthetic Spacer */}
                    <div className="h-24" />

                    <Footer />

                    <Dock />
                </div>
            )}

        </main>
    );
}