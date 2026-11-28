"use client";

import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CirclingBorderLight } from "@/components/ui/CirclingBorderLight";
import {
    faCube,
    faFilm,
    faBezierCurve,
    faWandMagicSparkles,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";

interface ServiceItem {
    id: string;
    title: string;
    category: string;
    description: string;
    image: string;
    icon: any;
    deliverables: string[];
    stat: string;
}

const SERVICES: ServiceItem[] = [
    {
        id: "01",
        title: "3D Product Films",
        category: "For product launches",
        description:
            "Have a product to show? I make 3D videos in Blender that let people see its shape, materials, and little details up close.",
        image: "/images/poster-zam-product.webp",
        icon: faCube,
        deliverables: ["Product reveal videos", "Close-up detail shots", "3D modeling and lighting", "Edits for your launch"],
        stat: "As seen in Zam Phone",
    },
    {
        id: "02",
        title: "Card Animations",
        category: "For digital products",
        description:
            "I turn card designs into short animations, using close-ups and movement to make the details easier to notice.",
        image: "/images/poster-card-motion.webp",
        icon: faBezierCurve,
        deliverables: ["Animated card reveals", "Material and detail shots", "Short motion studies", "Social-ready edits"],
        stat: "As seen in Card Animation v1",
    },
    {
        id: "03",
        title: "Brand & Product Shorts",
        category: "For campaigns and social",
        description:
            "For a campaign or social post, I make short product films built around clear shots, thoughtful lighting, and the feel of your brand.",
        image: "/images/poster-ayunta-brand.webp",
        icon: faFilm,
        deliverables: ["Product-focused short films", "Studio-style packshots", "Campaign visuals", "Short edits for social"],
        stat: "As seen in Ayunta",
    },
];

const AppleCard = ({ service }: { service: ServiceItem }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x, { stiffness: 180, damping: 20 });
    const ySpring = useSpring(y, { stiffness: 180, damping: 20 });

    const transform = useMotionTemplate`perspective(1000px) rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const rX = ((mouseY / rect.height) - 0.5) * -16;
        const rY = ((mouseX / rect.width) - 0.5) * 16;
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
            style={{ transform }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-7 md:p-8 backdrop-blur-2xl border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.5)] hover:border-white/20 transition-colors duration-500 specular-highlight"
        >
            {/* Smooth Circling Border Lighting (Apple Specular Beam) */}
            <CirclingBorderLight duration={9} color="rgba(255, 255, 255, 0.95)" />

            {/* Top hairline specular reflection */}
            <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

            {/* Subtle corner light sheen */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/[0.03] rounded-full blur-2xl pointer-events-none group-hover:bg-white/[0.06] transition-colors duration-500" />

            <div>
                {/* Header with Icon and Category Tag */}
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white shadow-inner group-hover:scale-105 group-hover:bg-white/10 transition-all duration-300">
                            <FontAwesomeIcon icon={service.icon} className="text-base text-neutral-200" />
                        </div>
                        <div>
                            <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 block">
                                {service.id} {"//"} {service.category}
                            </span>
                            <span className="text-xs font-medium text-neutral-300">
                                {service.stat}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-white tracking-tight mb-3 group-hover:text-titanium transition-colors">
                    {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm font-normal text-neutral-400 leading-relaxed mb-6">
                    {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2 mb-8 pt-4 border-t border-white/[0.06]">
                    {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs text-neutral-300">
                            <FontAwesomeIcon icon={faCheck} className="text-[10px] text-emerald-400/80" />
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Keep the complete poster visible: its own typography sits close to the edges. */}
            <div className="relative w-full aspect-[20/9] rounded-2xl overflow-hidden border border-white/10 bg-[#0b0d11] group-hover:border-white/20 transition-colors duration-500">
                <Image
                    src={service.image}
                    alt={`${service.title} — poster composed from Aldyernesto's own work`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain"
                />
            </div>
        </motion.div>
    );
};

export default function AppleServices() {
    return (
        <section className="relative w-full pt-36 pb-28 px-6 md:px-12 bg-[#060608] scroll-mt-20" id="capabilities">
            {/* Background Atmosphere */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white/[0.015] blur-[150px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-300 mb-4 specular-highlight">
                        <FontAwesomeIcon icon={faWandMagicSparkles} className="text-[11px] text-neutral-400" />
                        <span className="uppercase tracking-[0.2em] font-medium text-[11px]">3D &amp; motion</span>
                    </div>

                    <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white mb-6">
                        I still make <span className="text-titanium">product films.</span>
                    </h2>

                    <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
                        Software takes most of my week now, but I still take on 3D work. These are the three kinds of videos I make, and we can figure out the right approach together.
                    </p>
                </div>

                {/* 3D Glass Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {SERVICES.map((service) => (
                        <AppleCard key={service.id} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
}
