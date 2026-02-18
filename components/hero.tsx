"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "@/lib/gsap";
import { ArrowDown } from "lucide-react";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        // GSAP ScrollTrigger for parallax/fade on scroll
        if (containerRef.current) {
            gsap.to(containerRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
                y: 100,
                opacity: 0.5,
            });
        }

        // Pause video when tab inactive
        const handleVisibilityChange = () => {
            if (document.hidden) {
                videoRef.current?.pause();
            } else {
                videoRef.current?.play();
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, []);

    const headingWords = "Cinematic Spaces for Visionaries".split(" ");

    return (
        <div
            ref={containerRef}
            className="relative h-screen min-h-screen w-full flex items-center overflow-hidden bg-black"
        >
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover scale-[1.1]"
                >
                    <source src="/videos/hero.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 pt-20">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="block text-white/70 text-sm uppercase tracking-[0.3em] mb-6 font-medium"
                >
                    Established 2012 — Award Winning Studio
                </motion.span>

                <h1 className="text-white text-5xl md:text-8xl font-bold leading-[1.1] max-w-5xl mb-12">
                    {headingWords.map((word, i) => (
                        <motion.span
                            key={i}
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 1,
                                ease: [0.6, 0.01, 0.05, 0.9] as any,
                                delay: 0.8 + i * 0.1,
                            }}
                            className="inline-block mr-[0.2em]"
                        >
                            {word}
                        </motion.span>
                    ))}
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                    className="text-white/60 text-lg md:text-xl max-w-xl mb-12 leading-relaxed"
                >
                    We curate minimalist experiences through architecture that breathes,
                    merging natural light with raw industrial materials to create timeless
                    sanctuaries.
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-6">
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.8 }}
                        className="px-10 py-5 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all flex items-center justify-center gap-3 group"
                    >
                        Explore Projects
                        <div className="w-2 h-2 bg-black rounded-full group-hover:scale-150 transition-transform" />
                    </motion.button>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 2.0 }}
                        className="px-10 py-5 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all"
                    >
                        Our Philosophy
                    </motion.button>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
            >
                <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent overflow-hidden">
                    <motion.div
                        animate={{ y: [0, 80] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-full h-full bg-white shadow-[0_0_10px_white]"
                    />
                </div>
                <span className="text-[10px] text-white/40 uppercase tracking-[0.5em]">Scroll</span>
            </motion.div>
        </div>
    );
}
