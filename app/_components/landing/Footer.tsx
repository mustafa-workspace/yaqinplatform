import Image from "next/image";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

import { NAV_ITEMS, SocialLinks } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="bg-black text-white py-16 dir-rtl border-t border-white/10">
            <div className="container mx-auto px-4 flex flex-col items-center text-center">

                {/* Logo */}
                <div className="mb-8">
                    <Link href="/">
                        <Image
                            src="/single-logo.png"
                            alt="Yaqin Platform Logo"
                            width={120}
                            height={120}
                            className="object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
                        />
                    </Link>
                </div>

                {/* Navigation Links - Centered & split if too many, or just one clean row/grid */}
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-10 max-w-2xl">
                    {NAV_ITEMS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm md:text-base text-gray-400 hover:text-[#F59E0B] transition-colors font-medium tracking-wide uppercase"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Divider */}
                <div className="w-full max-w-sm h-px bg-white/10 mb-10" />

                {/* Secondary Links (Optional - Directory, Pricing, etc if needed as per design image logic, but reusing navLinks for now or adding extras) */}
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-10 text-xs text-gray-500">
                    <Link href="/privacy" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
                    <Link href="/terms" className="hover:text-white transition-colors">شروط الاستخدام</Link>
                    <Link href="/contact" className="hover:text-white transition-colors">اتصل بنا</Link>
                </div>

                {/* Social Media Icons */}
                <div className="flex gap-6 mb-12">
                    <SocialIcon href={SocialLinks.facebook} icon={<Facebook size={18} />} label="Facebook" />
                    <SocialIcon href={SocialLinks.twitter} icon={<Twitter size={18} />} label="Twitter" />
                    <SocialIcon href={SocialLinks.instagram} icon={<Instagram size={18} />} label="Instagram" />
                    <SocialIcon href={SocialLinks.linkedin} icon={<Linkedin size={18} />} label="LinkedIn" />
                    <SocialIcon href={SocialLinks.youtube} icon={<Youtube size={18} />} label="Youtube" />
                </div>

                {/* Copyright */}
                <div className="text-gray-600 text-xs dir-ltr">
                    <p>© {new Date().getFullYear()} Yaqin Platform. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <a
            href={href}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300"
            aria-label={label}
        >
            {icon}
        </a>
    )
}
