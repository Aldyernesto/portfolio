"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

const ROTATION_RANGE = 32.5;
const HALF_ROTATION_RANGE = 32.5 / 2;

export const Neon3DCard = ({
    title,
    description,
    image,
    color = "#00ffff", // Default cyan neon
}: {
    title: string;
    description: string;
    image: string;
    color?: string;
}) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x);
    const ySpring = useSpring(y);

    const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
        const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

        const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
        const rY = mouseX / width - HALF_ROTATION_RANGE;

        x.set(rX);
        y.set(rY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                transform,
            }}
            className="relative h-96 w-full rounded-xl bg-neutral-900 border border-white/10 overflow-hidden group"
        >
            {/* Background Image */}
            <div
                style={{
                    transform: "translateZ(75px)",
                    transformStyle: "preserve-3d",
                }}
                className="absolute inset-4 grid place-content-center rounded-xl bg-black shadow-lg"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ backgroundImage: `url(${image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-6 translate-z-20">
                    <h3
                        className="text-3xl font-bold mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
                        style={{ color: color, textShadow: `0 0 20px ${color}80` }}
                    >
                        {title}
                    </h3>
                    <p className="text-sm text-neutral-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        {description}
                    </p>
                </div>
            </div>

            {/* Neon Glow Border Effect */}
            <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    boxShadow: `inset 0 0 40px ${color}40, 0 0 20px ${color}40`,
                    border: `1px solid ${color}80`
                }}
            />
        </motion.div>
    );
};
