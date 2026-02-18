"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";

interface MobileMenuProps {
    closeMenu: () => void;
}

const navLinks = [
    { href: "/", label: "Home" },
    { href: "#about", label: "Studio" },
    { href: "#services", label: "Expertise" },
    { href: "#projects", label: "Work" },
    { href: "#testimonials", label: "Journal" },
    { href: "#contact", label: "Contact" },
];

const menuVariants: Variants = {
    initial: { x: "100%" },
    animate: { x: 0, transition: { duration: 0.8, ease: [0.6, 0.01, 0.05, 0.9] as any } },
    exit: { x: "100%", transition: { duration: 0.6, ease: [0.6, 0.01, 0.05, 0.9] as any } },
};

const linkVariants: Variants = {
    initial: { y: 80, opacity: 0 },
    animate: (i: number) => ({
        y: 0,
        opacity: 1,
        transition: {
            delay: 0.3 + i * 0.1,
            duration: 0.8,
            ease: [0.6, 0.01, 0.05, 0.9] as any,
        },
    }),
};

export default function MobileMenu({ closeMenu }: MobileMenuProps) {
    return (
        <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-[60] bg-black text-white flex flex-col"
        >
            <div className="container mx-auto px-6 md:px-12 py-8 flex justify-between items-center">
                <span className="text-xl font-bold tracking-tighter">ELARCHITEK</span>
                <button
                    onClick={closeMenu}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                    <X size={32} />
                </button>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center gap-8 py-20">
                {navLinks.map((link, i) => (
                    <motion.div
                        key={link.label}
                        custom={i}
                        variants={linkVariants}
                        className="overflow-hidden"
                    >
                        <Link
                            href={link.href}
                            onClick={closeMenu}
                            className="text-5xl md:text-7xl font-bold hover:italic transition-all duration-300 block"
                        >
                            {link.label}
                        </Link>
                    </motion.div>
                ))}
            </div>

            <div className="p-12 text-center text-white/40 border-t border-white/10">
                <p>© 2026 ELARCHITEK STUDIO. BALANCED SPACES, INFINITE IMPACT.</p>
            </div>
        </motion.div>
    );
}
