import { Variants } from "framer-motion";

export const fadeInUp: Variants = {
    initial: {
        y: 60,
        opacity: 0,
    },
    animate: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: [0.6, 0.01, 0.05, 0.9],
        },
    },
};

export const staggerContainer: Variants = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export const wordReveal: Variants = {
    initial: {
        y: "100%",
    },
    animate: (i: number) => ({
        y: 0,
        transition: {
            duration: 1,
            ease: [0.6, 0.01, 0.05, 0.95],
            delay: i * 0.1,
        },
    }),
};

export const fadeIn: Variants = {
    initial: {
        opacity: 0,
    },
    animate: {
        opacity: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut",
        },
    },
};
