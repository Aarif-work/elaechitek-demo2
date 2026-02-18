"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionWrapper from "./section-wrapper";
import { fadeInUp } from "@/lib/animations";

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

    return (
        <SectionWrapper id="about" className="bg-black text-white">
            <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl group">
                    <motion.div style={{ y, height: "130%" }} className="absolute -top-[15%] left-0 w-full bg-neutral-900">
                        <Image
                            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
                            alt="Architecture Studio"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </motion.div>
                    <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl pointer-events-none" />
                </div>

                <div className="flex flex-col gap-8">
                    <motion.div variants={fadeInUp}>
                        <span className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold">The Studio</span>
                        <h2 className="text-4xl md:text-6xl font-bold mt-4 leading-tight">
                            Designing the future <br /> of living spaces.
                        </h2>
                    </motion.div>

                    <motion.p variants={fadeInUp} className="text-lg text-white/60 leading-relaxed font-light">
                        Founded in the heart of the city, ELARCHITEK operates at the intersection of architecture, art, and nature.
                        We believe that every structure should tell a story, reflecting the identity of its inhabitants while
                        respecting the environment it occupies.
                    </motion.p>

                    <motion.p variants={fadeInUp} className="text-lg text-white/60 leading-relaxed font-light">
                        Our approach is deeply collaborative and meticulously precise. We don't just build walls; we sculpt
                        light and volume to enhance the human experience. From minimalist residential retreats to
                        monolithic urban landmarks, our work is defined by a commitment to raw materials and refined details.
                    </motion.p>

                    <motion.div variants={fadeInUp} className="flex gap-12 mt-4">
                        <div>
                            <span className="block text-4xl font-bold">120+</span>
                            <span className="text-white/40 text-xs uppercase tracking-widest">Completed Works</span>
                        </div>
                        <div>
                            <span className="block text-4xl font-bold">15</span>
                            <span className="text-white/40 text-xs uppercase tracking-widest">Global Awards</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </SectionWrapper>
    );
}
