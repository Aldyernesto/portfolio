"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const ITEMS = [
    {
        id: 1,
        title: "VIRAL ENGINEERING",
        subtitle: "26+ VIRAL HITS",
        description: "Data-driven storytelling that hacks retention. We don't just edit video; we engineer attention spans to dominate algorithms.",
        image: "/images/bento_journey.png",
    },
    {
        id: 2,
        title: "VISUAL LUXURY",
        subtitle: "CINEMA STANDARD",
        description: "High-end sculpting & VFX that elevates brand equity instantly. Pixar-quality visuals that make your product feel expensive.",
        image: "/images/bento_3d_vis.png",
    },
    {
        id: 3,
        title: "SYSTEMS & AUTOMATION",
        subtitle: "CUSTOM TOOLING",
        description: "Building proprietary software (like Postiz) to automate creative workflows. Efficiency meets creativity.",
        image: "/images/bento_graphic_design.png",
    },
    {
        id: 4,
        title: "HYBRID CREATIVE",
        subtitle: "ART + CODE",
        description: "Bridging the gap between Pixar-level Artistry and High-Performance Engineering. The full stack creative department.",
        image: "/images/bento_inspiration.png",
    },
];

export default function CrazySlider() {
    const [activeItem, setActiveItem] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleNext = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setActiveItem((prev) => (prev + 1) % ITEMS.length);
        setTimeout(() => setIsAnimating(false), 1000);
    };

    const handlePrev = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setActiveItem((prev) => (prev - 1 + ITEMS.length) % ITEMS.length);
        setTimeout(() => setIsAnimating(false), 1000);
    };

    // Calculate the order of items based on activeItem
    const getOrderedItems = () => {
        const ordered = [];
        for (let i = 0; i < ITEMS.length; i++) {
            ordered.push(ITEMS[(activeItem + i) % ITEMS.length]);
        }
        return ordered;
    };

    const orderedItems = getOrderedItems();

    return (
        <div className="relative w-full h-screen overflow-hidden bg-black text-white">
            {/* Background Image (Active Item) */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={orderedItems[0].id}
                        initial={{ opacity: 0, scale: 1.2 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                        className="absolute inset-0 w-full h-full"
                    >
                        <Image
                            src={orderedItems[0].image}
                            alt={orderedItems[0].title}
                            fill
                            className="object-cover opacity-60"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Content Overlay */}
            <div className="absolute top-[20%] left-[10%] z-10 max-w-xl">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={orderedItems[0].id}
                        initial={{ y: 50, opacity: 0, filter: "blur(10px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        exit={{ y: -50, opacity: 0, filter: "blur(10px)" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-sm font-bold tracking-widest mb-2 text-cyan-400">
                            SERVICES
                        </h3>
                        <h1 className="text-6xl md:text-8xl font-bold leading-none mb-4">
                            {orderedItems[0].title}
                        </h1>
                        <h2 className="text-4xl md:text-6xl font-bold text-orange-500 mb-6">
                            {orderedItems[0].subtitle}
                        </h2>
                        <p className="text-sm md:text-base opacity-80 mb-8 leading-relaxed">
                            {orderedItems[0].description}
                        </p>
                        <div className="flex gap-4">
                            <button className="px-8 py-3 bg-white text-black font-bold text-sm tracking-widest hover:bg-gray-200 transition-colors">
                                SEE MORE
                            </button>
                            <button className="px-8 py-3 border border-white text-white font-bold text-sm tracking-widest hover:bg-white/10 transition-colors">
                                SUBSCRIBE
                            </button>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Thumbnails (Next Items) */}
            <div className="absolute bottom-[50px] left-[50%] z-20 flex gap-4">
                {orderedItems.slice(1).map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="relative w-[150px] h-[220px] rounded-2xl overflow-hidden cursor-pointer group shrink-0"
                        onClick={() => {
                            // Optional: Click thumbnail to jump to it
                            // For now, just next
                            handleNext();
                        }}
                    >
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute bottom-4 left-4 z-10">
                            <h4 className="text-white font-bold text-sm">{item.title}</h4>
                            <p className="text-white/60 text-xs">{item.subtitle}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Navigation Buttons */}
            <div className="absolute bottom-[50px] left-[10%] z-30 flex gap-4">
                <button
                    onClick={handlePrev}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                    ←
                </button>
                <button
                    onClick={handleNext}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                    →
                </button>
            </div>
        </div>
    );
}
