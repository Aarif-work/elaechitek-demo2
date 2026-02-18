"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "./section-wrapper";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Plus, X } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "The Monolith",
        category: "Residential",
        image: "https://images.unsplash.com/photo-1600585154340-be6199f7a096?auto=format&fit=crop&q=80&w=1000",
        description: "A concrete masterpiece nestled in the Swiss Alps, focusing on brutalist aesthetics and warmth.",
    },
    {
        id: 2,
        title: "Azure Pavilion",
        category: "Hospitality",
        image: "https://images.unsplash.com/photo-1600607687940-47a0f9259d47?auto=format&fit=crop&q=80&w=1000",
        description: "A coastal retreat that blurs the lines between indoor luxury and the wild ocean horizon.",
    },
    {
        id: 3,
        title: "Glass Sanctum",
        category: "Workspace",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
        description: "A light-filled office complex designed to foster creativity through transparency and greenery.",
    },
    {
        id: 4,
        title: "Obsidian Heights",
        category: "Mixed-Use",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000",
        description: "An urban landmark featuring a matte-black facade and revolutionary geometric terraces.",
    },
    {
        id: 5,
        title: "Etheria Villas",
        category: "Residential",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000",
        description: "Smart homes integrated with self-sustaining water and energy systems in a desert oasis.",
    },
    {
        id: 6,
        title: "The Gallery",
        category: "Cultural",
        image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&q=80&w=1000",
        description: "A contemporary art space where the architecture itself is the first installation you encounter.",
    },
];

export default function Projects() {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const selectedProject = projects.find((p) => p.id === selectedId);

    return (
        <SectionWrapper id="projects" className="bg-black text-white">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <motion.span variants={fadeInUp} className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold font-mono">Archive</motion.span>
                    <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-bold mt-4">Selected Works</motion.h2>
                </div>
                <motion.p variants={fadeInUp} className="text-white/40 max-w-sm mb-2">
                    A collection of our most ambitious projects across four continents.
                </motion.p>
            </div>

            <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {projects.map((project) => (
                    <motion.div
                        key={project.id}
                        variants={fadeInUp}
                        whileHover={{ y: -5 }}
                        className="group relative h-[450px] overflow-hidden rounded-2xl cursor-pointer"
                        onClick={() => setSelectedId(project.id)}
                    >
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                        <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <span className="text-white/60 text-xs uppercase tracking-widest mb-2">{project.category}</span>
                            <h3 className="text-3xl font-bold">{project.title}</h3>
                            <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-sm font-medium">
                                View Details <Plus size={16} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <AnimatePresence>
                {selectedId && selectedProject && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedId(null)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                        />

                        <motion.div
                            layoutId={`project-${selectedId}`}
                            className="relative w-full max-w-5xl bg-neutral-900 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl"
                        >
                            <button
                                onClick={() => setSelectedId(null)}
                                className="absolute top-6 right-6 z-10 p-2 bg-black/50 hover:bg-black rounded-full text-white transition-colors"
                            >
                                <X size={24} />
                            </button>

                            <div className="relative w-full md:w-3/5 h-[300px] md:h-auto overflow-hidden">
                                <Image
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-center">
                                <span className="text-white/40 uppercase tracking-[0.2em] text-xs font-semibold mb-2">
                                    {selectedProject.category}
                                </span>
                                <h3 className="text-4xl font-bold mb-6">{selectedProject.title}</h3>
                                <p className="text-white/60 text-lg leading-relaxed mb-8">
                                    {selectedProject.description}
                                </p>
                                <button className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-neutral-200 transition-colors">
                                    Case Study
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </SectionWrapper>
    );
}
