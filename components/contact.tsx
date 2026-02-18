"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./section-wrapper";
import { fadeInUp } from "@/lib/animations";
import { Send, MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
    return (
        <SectionWrapper id="contact" className="bg-black text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                    <motion.span variants={fadeInUp} className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold">Connect</motion.span>
                    <motion.h2 variants={fadeInUp} className="text-4xl md:text-7xl font-bold mt-4 mb-8">Let's build <br /> together.</motion.h2>

                    <motion.p variants={fadeInUp} className="text-xl text-white/60 font-light mb-12 max-w-md">
                        Whether you have a specific project in mind or just want to explore
                        possibilities, we are here to listen.
                    </motion.p>

                    <div className="flex flex-col gap-8">
                        <motion.div variants={fadeInUp} className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white/60">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-white/40 uppercase tracking-widest font-semibold">Visit Us</p>
                                <p className="text-lg">124 Industrial Ave, Brooklyn, NY</p>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white/60">
                                <Mail size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-white/40 uppercase tracking-widest font-semibold">Email Us</p>
                                <p className="text-lg">hello@elarchitek.studio</p>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white/60">
                                <Phone size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-white/40 uppercase tracking-widest font-semibold">Call Us</p>
                                <p className="text-lg">+1 (555) 234-8900</p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    variants={fadeInUp}
                    className="bg-neutral-900 p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl"
                >
                    <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="bg-black border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-white transition-all text-white placeholder:text-white/20"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-black border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-white transition-all text-white placeholder:text-white/20"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Your Message</label>
                            <textarea
                                rows={5}
                                placeholder="Tell us about your project..."
                                className="bg-black border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-white transition-all text-white placeholder:text-white/20 resize-none"
                            />
                        </div>

                        <button className="w-full py-5 bg-white text-black font-bold rounded-xl hover:bg-neutral-200 transition-all flex items-center justify-center gap-3 group">
                            Send Inquiry
                            <Send size={18} className="translate-x-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </form>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
