import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import { cn } from "@/lib/utils";

const clash = localFont({
    src: "../../public/fonts/ClashDisplay-Variable.woff2",
    variable: "--font-clash",
    display: "swap",
});

const satoshi = localFont({
    src: "../../public/fonts/Satoshi-Variable.woff2",
    variable: "--font-sans",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Dhruv Saini | Full Stack Engineer",
    description: "Portfolio of Dhruv Saini. Engineering logic into art.",
    icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body
            className={cn(
                clash.variable,
                satoshi.variable,
                /* 🚀 Swapped zinc for background/foreground variables */
                "font-sans antialiased bg-background text-foreground transition-colors duration-300 overflow-x-hidden"
            )}
        >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            {/* 1. Global Technical Grid (Variablized color) */}
            <div
                className="fixed inset-0 z-[-1] pointer-events-none opacity-[0.03] dark:opacity-[0.08]"
                style={{
                    /* 🚀 Grid dots now follow your primary (Red/Pink) color */
                    backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
                    backgroundSize: '48px 48px'
                }}
            />

            {/* 2. Noise Overlay */}
            <div
                className="fixed inset-0 z-[100] pointer-events-none opacity-[0.03] mix-blend-overlay"
                style={{
                    backgroundImage: 'url("/noise.png")',
                    backgroundRepeat: 'repeat',
                    backgroundSize: '100px 100px'
                }}
            />

            <main className="min-h-screen relative flex flex-col">
                {children}
            </main>
        </ThemeProvider>
        </body>
        </html>
    );
}