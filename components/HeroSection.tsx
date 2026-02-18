"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

/* ─── Animation variants ─── */
const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.4,
        },
    },
};

const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 48 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
};

const wordVariants: Variants = {
    hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
};

const buttonContainerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 1.4,
        },
    },
};

const buttonVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
};

/* ─── Staggered word renderer ─── */
function AnimatedHeading({
    line1,
    line2,
    reducedMotion,
}: {
    line1: string;
    line2: string;
    reducedMotion: boolean | null;
}) {
    const words1 = line1.split(" ");
    const words2 = line2.split(" ");

    if (reducedMotion) {
        return (
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-white">
                <span className="block">{line1}</span>
                <span className="block bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text text-transparent">
                    {line2}
                </span>
            </h1>
        );
    }

    return (
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-white">
            <span className="block overflow-hidden">
                <motion.span className="flex flex-wrap gap-x-4" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
                    {words1.map((word, i) => (
                        <motion.span key={i} variants={wordVariants} className="inline-block">
                            {word}
                        </motion.span>
                    ))}
                </motion.span>
            </span>
            <span className="block overflow-hidden mt-1">
                <motion.span
                    className="flex flex-wrap gap-x-4 bg-gradient-to-r from-white via-white/90 to-white/50 bg-clip-text text-transparent"
                    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
                >
                    {words2.map((word, i) => (
                        <motion.span key={i} variants={wordVariants} className="inline-block">
                            {word}
                        </motion.span>
                    ))}
                </motion.span>
            </span>
        </h1>
    );
}

/* ─── Main Component ─── */
export default function HeroSection() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [videoLoaded, setVideoLoaded] = useState(false);
    const reducedMotion = useReducedMotion();

    /* Pause video when tab is inactive */
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (!videoRef.current) return;
            if (document.hidden) {
                videoRef.current.pause();
            } else {
                videoRef.current.play().catch(() => { });
            }
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
    }, []);

    const handleVideoLoaded = () => setVideoLoaded(true);

    return (
        <section
            className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
            aria-label="Hero section"
        >
            {/* ── Blurred poster placeholder ── */}
            <div
                className="absolute inset-0 bg-neutral-900 transition-opacity duration-1000"
                style={{ opacity: videoLoaded ? 0 : 1 }}
                aria-hidden="true"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black" />
                {/* Subtle animated shimmer while loading */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />
            </div>

            {/* ── Background Video ── */}
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                    opacity: videoLoaded ? 1 : 0,
                    transition: "opacity 1.2s ease",
                }}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                disablePictureInPicture
                controlsList="nodownload nofullscreen noremoteplayback"
                onLoadedData={handleVideoLoaded}
                onCanPlay={handleVideoLoaded}
                aria-hidden="true"
            >
                <source src="/videos/hero.mp4" type="video/mp4" />
            </video>

            {/* ── Dark overlay gradient ── */}
            <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{
                    background:
                        "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.75) 100%)",
                }}
            />

            {/* ── Subtle vignette ── */}
            <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)",
                }}
            />

            {/* ── Content ── */}
            <motion.div
                className="relative z-10 flex flex-col items-center justify-center text-center px-6 sm:px-10 max-w-6xl mx-auto"
                variants={reducedMotion ? undefined : containerVariants}
                initial={reducedMotion ? "visible" : "hidden"}
                animate="visible"
            >
                {/* Eyebrow label */}
                <motion.div
                    variants={reducedMotion ? undefined : fadeUpVariants}
                    className="mb-6 sm:mb-8"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white/70 text-xs sm:text-sm font-medium tracking-widest uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
                        Architecture Studio
                    </span>
                </motion.div>

                {/* Heading */}
                <motion.div
                    variants={reducedMotion ? undefined : fadeUpVariants}
                    className="mb-6 sm:mb-8"
                >
                    <AnimatedHeading
                        line1="Design Beyond"
                        line2="Imagination"
                        reducedMotion={reducedMotion}
                    />
                </motion.div>

                {/* Subtitle */}
                <motion.p
                    variants={reducedMotion ? undefined : fadeUpVariants}
                    className="text-base sm:text-lg md:text-xl text-white/60 font-light max-w-xl leading-relaxed mb-10 sm:mb-12"
                >
                    We craft spaces that transcend the ordinary — where precision meets
                    poetry, and every structure tells a timeless story.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    variants={reducedMotion ? undefined : buttonContainerVariants}
                    initial={reducedMotion ? "visible" : "hidden"}
                    animate="visible"
                    className="flex flex-col sm:flex-row items-center gap-4"
                >
                    {/* Primary CTA */}
                    <motion.a
                        variants={reducedMotion ? undefined : buttonVariants}
                        href="#projects"
                        className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black text-sm font-semibold tracking-wide overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] active:scale-100"
                    >
                        <span className="relative z-10">Explore Our Work</span>
                        <svg
                            className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                        {/* Shimmer effect */}
                        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-black/10 to-transparent" />
                    </motion.a>

                    {/* Ghost CTA */}
                    <motion.a
                        variants={reducedMotion ? undefined : buttonVariants}
                        href="#contact"
                        className="group inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/30 bg-white/5 backdrop-blur-sm text-white text-sm font-semibold tracking-wide transition-all duration-300 hover:border-white/60 hover:bg-white/10 hover:scale-105 active:scale-100"
                    >
                        <span>Get in Touch</span>
                        <svg
                            className="w-4 h-4 opacity-60 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                    </motion.a>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    variants={reducedMotion ? undefined : fadeUpVariants}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
                >
                    <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Scroll</span>
                    <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent relative overflow-hidden">
                        <motion.div
                            className="absolute top-0 left-0 w-full bg-white/80"
                            style={{ height: "40%" }}
                            animate={{ y: ["0%", "250%"] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
