"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./section-wrapper";
import { fadeInUp } from "@/lib/animations";

const testimonials = [
    {
        text: "Elarchitek transformed our vision into a tangible reality. Their attention to light and raw materiality is unparalleled.",
        author: "Jonathan Reeve",
        role: "Founding Partner, Nexus Group",
    },
    {
        text: "A truly collaborative process. They listen, challenge, and ultimately deliver something far beyond expectations.",
        author: "Elena Sorokin",
        role: "Private Client, Etheria Villas",
    },
    {
        text: "The most forward-thinking architectural studio we have ever worked with. A benchmark for modern design.",
        author: "Markus Webber",
        role: "CEO, Urban Developments",
    },
    {
        text: "They don't just build structures; they build experiences. Every corner of our new office is a masterpiece.",
        author: "Sarah Chen",
        role: "Creative Director, Studio Flux",
    },
];

export default function Testimonials() {
    return (
        <SectionWrapper id="testimonials" className="bg-neutral-950 text-white !py-40">
            <div className="text-center mb-24">
                <motion.span variants={fadeInUp} className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold">Voices</motion.span>
                <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-bold mt-4">Legacy of Trust</motion.h2>
            </div>

            <div className="relative overflow-hidden py-10">
                <div className="flex gap-8 group">
                    {/* First loop of items */}
                    <div className="flex gap-8 animate-marquee group-hover:pause">
                        {[...testimonials, ...testimonials].map((t, i) => (
                            <div
                                key={i}
                                className="w-[350px] md:w-[450px] flex-shrink-0 p-10 bg-black border border-white/5 rounded-3xl"
                            >
                                <div className="flex gap-1 mb-8">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <div key={s} className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                    ))}
                                </div>
                                <p className="text-xl md:text-2xl font-light italic text-white/80 mb-8 leading-relaxed">
                                    "{t.text}"
                                </p>
                                <div>
                                    <h4 className="font-bold text-white">{t.author}</h4>
                                    <span className="text-sm text-white/40 uppercase tracking-widest">{t.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .animate-marquee {
          display: flex;
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 2)); }
        }
        .pause {
          animation-play-state: paused;
        }
      `}</style>
        </SectionWrapper>
    );
}
