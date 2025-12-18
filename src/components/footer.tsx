"use client";

export function Footer() {
    return (
        /* 🚀 bg-background and border-border now follow your global CSS variables */
        <footer className="py-8 px-6 border-t border-border bg-background text-center">
            <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-4">

                {/* Credits */}
                <div className="text-sm text-muted-foreground font-mono">
                    © Designed & Engineered by <span className="text-foreground font-semibold">Dhruv Saini</span>.
                </div>

                {/* The Otter Easter Egg */}
                <div className="group relative flex items-center justify-center w-8 h-8 cursor-help opacity-50 hover:opacity-100 transition-opacity">
                    <div className="text-xl hover:animate-bounce">🦦</div>

                    {/* Tooltip */}
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                        <div className="bg-pink-500 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-lg">
                            For my bestie &lt;3
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
}