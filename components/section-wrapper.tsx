"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
    children: ReactNode;
    id?: string;
    className?: string;
    fullWidth?: boolean;
}

export default function SectionWrapper({
    children,
    id,
    className,
    fullWidth = false,
}: SectionWrapperProps) {
    return (
        <section
            id={id}
            className={cn(
                "relative py-24 md:py-32 overflow-hidden",
                !fullWidth && "container mx-auto px-6 md:px-12",
                className
            )}
        >
            <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: "-100px" }}
            >
                {children}
            </motion.div>
        </section>
    );
}
