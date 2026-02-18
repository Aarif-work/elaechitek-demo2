"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./section-wrapper";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Ruler, Building2, Paintbrush, Compass, Trees, Layout } from "lucide-react";

const services = [
    {
        title: "Architectural Design",
        description: "Conceptualization and planning of avant-garde structures that harmonize with their surroundings.",
        icon: Building2,
    },
    {
        title: "Interior Curation",
        description: "Bespoke interior solutions using natural materials and curated furniture for a cohesive living experience.",
        icon: Paintbrush,
    },
    {
        title: "Urban Planning",
        description: "Master planning for sustainable urban environments that prioritize community and flow.",
        icon: Compass,
    },
    {
        title: "Sustainable Landscapes",
        description: "Integrating green spaces and native vegetation into modern architectural frameworks.",
        icon: Trees,
    },
    {
        title: "Space Optimization",
        description: "Reimagining existing structures to maximize functionality without compromising aesthetic integrity.",
        icon: Layout,
    },
    {
        title: "Technical Precision",
        description: "Detailed construction documentation and structural engineering with uncompromising standards.",
        icon: Ruler,
    },
];

export default function Services() {
    return (
        <SectionWrapper id="services" className="bg-neutral-950 text-white">
            <div className="text-center mb-20">
                <motion.span variants={fadeInUp} className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold">Specialization</motion.span>
                <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-bold mt-4">Defining Excellence</motion.h2>
            </div>

            <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                {services.map((service, i) => (
                    <motion.div
                        key={i}
                        variants={fadeInUp}
                        whileHover={{ y: -10 }}
                        className="group p-8 bg-black border border-white/5 rounded-2xl hover:border-white/20 transition-all duration-300"
                    >
                        <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-8 group-hover:bg-white group-hover:text-black transition-colors duration-500">
                            <service.icon size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                        <p className="text-white/50 leading-relaxed font-light">
                            {service.description}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
        </SectionWrapper>
    );
}
