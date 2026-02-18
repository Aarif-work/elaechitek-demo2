"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import MobileMenu from "./mobile-menu";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 w-full z-50 transition-all duration-500",
                    scrolled
                        ? "bg-black/80 backdrop-blur-md py-4"
                        : "bg-transparent py-8"
                )}
            >
                <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
                        ELARCHITEK
                    </Link>

                    <button
                        onClick={() => setMenuOpen(true)}
                        className="flex items-center gap-2 group"
                    >
                        <span className="text-sm font-medium uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">
                            Menu
                        </span>
                        <div className="w-8 h-8 flex flex-col justify-center gap-1.5 items-end">
                            <span className="w-full h-0.5 bg-white origin-right transition-all group-hover:w-6" />
                            <span className="w-6 h-0.5 bg-white transition-all group-hover:w-full" />
                        </div>
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {menuOpen && (
                    <MobileMenu closeMenu={() => setMenuOpen(false)} />
                )}
            </AnimatePresence>
        </>
    );
}
