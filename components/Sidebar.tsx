"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    LayoutGrid,
    BookOpen,
    Mic2Icon,
    Users,
    FileArchive,
    PenTool,
    Settings,
    ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: LayoutGrid, label: "Overview", href: "/" },
    { icon: BookOpen, label: "Courses", href: "/courses" },
    { icon: FileArchive, label: "Articles", href: "/articles" },
    { icon: Mic2Icon, label: "Podcasts & Dialogue", href: "/podcasts" },
    { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <aside className="w-64 bg-white dark:bg-card border-r border-gray-100 dark:border-border h-screen sticky top-0 flex flex-col p-6 hidden md:flex">
            {/* Logo */}
            <div className="flex items-center gap-2 px-2 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <img src="/yaqin-logo.png" alt="Yaqin Logo" className="w-8 h-8 object-contain" />
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-foreground tracking-tight">Yaqin</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1">
                {menuItems.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                            isActive(item.href)
                                ? "bg-primary/5 text-primary dark:bg-primary/10 dark:text-primary"
                                : "text-gray-500 dark:text-muted-foreground hover:bg-gray-50 dark:hover:bg-accent hover:text-gray-900 dark:hover:text-accent-foreground"
                        )}
                    >
                        <item.icon size={20} className={isActive(item.href) ? "text-primary" : "text-gray-400"} />
                        {item.label}
                    </Link>
                ))}
            </nav>

            {/* Bottom CTA */}
            <div className="mt-auto pt-6">
                <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-5 text-primary-foreground relative overflow-hidden">
                    {/* Decorative circle */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl" />

                    <h3 className="font-semibold text-lg mb-1 relative z-10">Talk to a Counselor</h3>
                    <p className="text-primary-foreground/90 text-xs mb-4 relative z-10">24/7 Faith-based support.</p>

                    <button className="w-full bg-white text-primary text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 transition-colors relative z-10">
                        Connect Now
                        <ArrowRight size={14} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
