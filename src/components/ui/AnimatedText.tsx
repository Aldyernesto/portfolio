"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface AnimatedTextProps {
    text: string;
    highlight: string;
    className?: string;
    highlightClassName?: string;
}

export const AnimatedText = ({
    text,
    highlight,
    className,
    highlightClassName,
}: AnimatedTextProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    // Split text by highlight phrase
    const parts = text.split(highlight);
    const firstPart = parts[0] || "";
    const lastPart = parts[1] || "";

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.2,
            },
        },
    };

    const child = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            ref={ref}
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={className}
        >
            <span className="sr-only">{text}</span>
            <motion.span aria-hidden="true" className="relative inline-block">
                {firstPart.split(" ").map((word, i) => (
                    <motion.span key={`first-${i}`} variants={child} className="inline-block mr-[0.2em] text-white">
                        {word}
                    </motion.span>
                ))}
            </motion.span>

            <motion.span
                variants={child}
                className={`inline-block font-semibold relative bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 via-white to-neutral-400 bg-[length:200%_auto] ${highlightClassName || ""}`}
                aria-hidden="true"
            >
                {highlight}
            </motion.span>

            <motion.span aria-hidden="true" className="relative inline-block">
                {lastPart.split(" ").map((word, i) => (
                    <motion.span key={`last-${i}`} variants={child} className="inline-block mr-[0.2em] text-white">
                        {word}
                    </motion.span>
                ))}
            </motion.span>
        </motion.div>
    );
};
