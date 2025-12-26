"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { NAV_ITEMS } from "@/lib/constants";

export function Navbar() {
    const pathname = usePathname();
    const rightLinks = NAV_ITEMS.slice(0, 3);
    const leftLinks = NAV_ITEMS.slice(3, 6);

    return (
        <nav className="w-full py-6 px-4 md:px-12 flex items-center justify-center bg-background sticky top-0 z-50 border-b border-white/5">

            {/* Right Links */}
            <div className="hidden md:flex items-center gap-8">
                {rightLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className={cn(
                            "text-gray-400 hover:text-[#F59E0B] transition-colors font-medium text-lg",
                            pathname === link.href && "text-[#F59E0B] font-bold"
                        )}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>

            {/* Center Logo */}
            <div className="mx-12">
                <Link href="/">
                    <Image
                        src="/single-logo.png"
                        alt="Yaqin Logo"
                        width={60}
                        height={60}
                        className="object-contain brightness-0 invert" // Invert to make it white if it's black, or just use it if it's already suitable
                    />
                </Link>
            </div>

            {/* Left Links */}
            <div className="hidden md:flex items-center gap-8">
                {leftLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className={cn(
                            "text-gray-400 hover:text-[#F59E0B] transition-colors font-medium text-lg",
                            pathname === link.href && "text-[#F59E0B] font-bold"
                        )}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </nav>
    );
}
