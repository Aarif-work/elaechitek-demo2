"use client";

import Link from "next/link";
import { Instagram, Twitter, Linkedin, ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-black text-white border-t border-white/5 pt-24 pb-12">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="lg:col-span-2">
                        <Link href="/" className="text-4xl font-bold tracking-tighter block mb-8">
                            ELARCHITEK
                        </Link>
                        <p className="text-white/40 max-w-sm text-lg font-light leading-relaxed">
                            We create architecture that resonates. Our designs are a dialogue
                            between the built environment and the essence of living.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm uppercase tracking-[0.2em] font-bold mb-8 text-white/40">Studio</h4>
                        <ul className="flex flex-col gap-4">
                            <li><Link href="#about" className="text-white/70 hover:text-white transition-colors">Our Story</Link></li>
                            <li><Link href="#projects" className="text-white/70 hover:text-white transition-colors">Projects Archive</Link></li>
                            <li><Link href="#services" className="text-white/70 hover:text-white transition-colors">Services</Link></li>
                            <li><Link href="#contact" className="text-white/70 hover:text-white transition-colors">Career</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm uppercase tracking-[0.2em] font-bold mb-8 text-white/40">Connect</h4>
                        <div className="flex gap-6 mb-8">
                            <Link href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                <Instagram size={20} />
                            </Link>
                            <Link href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                <Twitter size={20} />
                            </Link>
                            <Link href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                <Linkedin size={20} />
                            </Link>
                        </div>
                        <p className="text-white/40 text-sm">
                            © 2026 Elarchitek Studio Inc. <br /> All rights reserved.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center py-12 border-t border-white/5 gap-8">
                    <div className="flex gap-12 text-xs uppercase tracking-widest text-white/30 font-semibold">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Use</Link>
                    </div>

                    <button
                        onClick={scrollToTop}
                        className="group flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-bold"
                    >
                        Back to Top
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                            <ArrowUp size={16} />
                        </div>
                    </button>
                </div>
            </div>
        </footer>
    );
}
