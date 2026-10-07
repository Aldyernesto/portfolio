"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CirclingBorderLight } from "@/components/ui/CirclingBorderLight";
import {
    faPlay,
    faPause,
    faVolumeHigh,
    faVolumeXmark,
    faFilm,
    faCube,
    faMobileScreen,
    faSliders,
    faArrowUpRightFromSquare,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";

interface Project {
    id: string;
    title: string;
    category: "3D & Hardware" | "Card Motion" | "Brand & Product";
    tools: string[];
    video: string;
    description: string;
    highlights: string;
}

const PROJECTS: Project[] = [
    {
        id: "01",
        title: "Zam Phone Prototype 2 — Product Reveal",
        category: "3D & Hardware",
        tools: ["Blender 3D", "Hard-Surface Modeling", "Cycles / Eevee"],
        video: "/video/Zam Phone Prototype 2.mp4",
        description:
            "A concept film for a phone design. I used close-ups and changing angles to show the camera, finish, and overall shape before revealing the full product.",
        highlights: "Phone concept · Product reveal",
    },
    {
        id: "02",
        title: "Cocu — Wireless Earbuds Reveal",
        category: "3D & Hardware",
        tools: ["Blender 3D", "Product Lighting", "Cycles / Eevee"],
        video: "/video/cocu-earbuds-1.mp4",
        description:
            "A product film for wireless earbuds. The camera moves between the earbuds and their charging case so the shape and small details have room to shine.",
        highlights: "Earbuds · Charging case · Close-ups",
    },
    {
        id: "03",
        title: "Card Animation v1 — Card Motion Study",
        category: "Card Motion",
        tools: ["Motion Design", "Card Animation"],
        video: "/video/Card Animation v1.mp4",
        description:
            "A motion study of card designs. I brought the surfaces, colors, and small details into focus with a series of close-up reveals.",
        highlights: "Card designs · Detail reveals",
    },
    {
        id: "04",
        title: "Simulasi Elixir v2 — Honey Fluid Study",
        category: "Brand & Product",
        tools: ["3ds Max", "Phoenix", "Fluid Simulation"],
        video: "/video/simulasi-elixir-v2.mp4",
        description:
            "I made the honey-pour animation for this Elixir food visual in 3ds Max using Phoenix. This is the exception to my usual Blender workflow.",
        highlights: "Honey simulation · 3ds Max + Phoenix",
    },
    {
        id: "05",
        title: "Sari Kurma — Packaging Motion",
        category: "3D & Hardware",
        tools: ["Packaging Motion", "Product Visual"],
        video: "/video/Kardus Sari Kurma.mp4",
        description:
            "A packaging animation showing the Sari Kurma carton opening and closing. The aim was simple: give people a clearer look at the product.",
        highlights: "Packaging · Opening sequence",
    },
    {
        id: "06",
        title: "Ayunta — Product Film",
        category: "Brand & Product",
        tools: ["Brand Motion", "Product Lighting", "Camera Study"],
        video: "/video/Ayunta rev03.mp4",
        description:
            "A short product film built around a group of bottles. Subtle lighting and a restrained camera keep the focus on the product itself.",
        highlights: "Bottle packshot · Studio lighting",
    },
    {
        id: "07",
        title: "HaramainKU: Hajj Brand Film",
        category: "Brand & Product",
        tools: ["Video Editing", "Interview + B-roll", "Kinetic Captions"],
        video: "/video/haji-brand-film.mp4",
        description:
            "A two-and-a-half-minute brand film for a Hajj travel company. I built the story around the director's interview and footage from Makkah, with on-screen captions carrying the key lines.",
        highlights: "Interview-led brand film · 4K source",
    },
];

type CategoryFilter = "All" | Project["category"];

export default function AppleWorkTheater() {
    const [selectedProject, setSelectedProject] = useState<Project>(PROJECTS[0]);
    const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    const filteredProjects = activeFilter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter);

    const togglePlay = () => {
        if (!videoRef.current) return;
        if (isPlaying) {
            videoRef.current.pause();
            setIsPlaying(false);
        } else {
            videoRef.current.play();
            setIsPlaying(true);
        }
    };

    const toggleMute = () => {
        if (!videoRef.current) return;
        videoRef.current.muted = !isMuted;
        setIsMuted(!isMuted);
    };

    const handleSelectProject = (project: Project) => {
        setSelectedProject(project);
        setIsPlaying(true);
    };

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.load();
            videoRef.current.play().catch(() => {
                // Autoplay may be blocked if unmuted
                setIsPlaying(false);
            });
        }
    }, [selectedProject]);

    return (
        <section className="relative w-full pt-32 pb-28 px-6 md:px-12 bg-[#060608] scroll-mt-20" id="work">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/[0.08]">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-300 mb-4 specular-highlight">
                            <FontAwesomeIcon icon={faFilm} className="text-[11px] text-neutral-400" />
                            <span className="uppercase tracking-[0.2em] font-medium text-[11px]">A few projects</span>
                        </div>
                        <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white">
                            Here&apos;s what <span className="text-titanium">I&apos;ve made.</span>
                        </h2>
                    </div>

                    {/* Filter Tabs (Apple Pill Design) */}
                    <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl">
                        {(["All", "3D & Hardware", "Card Motion", "Brand & Product"] as CategoryFilter[]).map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setActiveFilter(tab)}
                                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                                    activeFilter === tab
                                        ? "bg-white text-neutral-950 shadow-md font-semibold"
                                        : "text-neutral-400 hover:text-white hover:bg-white/[0.05]"
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Theater Display (Cinematic Apple Glass Viewport) */}
                <div className="relative mb-16 rounded-3xl overflow-hidden bg-black/60 border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.8)] specular-highlight">
                    {/* Smooth Circling Border Lighting */}
                    <CirclingBorderLight duration={12} color="rgba(255, 255, 255, 0.9)" />

                    {/* Top specular hairline */}
                    <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent z-20 pointer-events-none" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
                        {/* 16:9 Video Canvas */}
                        <div className="lg:col-span-8 relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
                            <video
                                ref={videoRef}
                                src={selectedProject.video}
                                playsInline
                                loop
                                autoPlay
                                muted={isMuted}
                                className="w-full h-full object-contain"
                            />

                            {/* Floating Glass Player Controls (Apple Style Bottom Bar) */}
                            <div className="absolute bottom-5 inset-x-5 z-20 flex items-center justify-between pointer-events-auto">
                                <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#0c0c10]/80 backdrop-blur-xl border border-white/15 shadow-xl">
                                    <button
                                        type="button"
                                        onClick={togglePlay}
                                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                                        aria-label={isPlaying ? "Pause" : "Play"}
                                    >
                                        <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} className="text-xs" />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={toggleMute}
                                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                                        aria-label={isMuted ? "Unmute" : "Mute"}
                                    >
                                        <FontAwesomeIcon icon={isMuted ? faVolumeXmark : faVolumeHigh} className="text-xs" />
                                    </button>
                                </div>

                                <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0c0c10]/80 backdrop-blur-xl border border-white/10 text-xs font-mono text-neutral-300">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    <span>{selectedProject.category}</span>
                                </div>
                            </div>
                        </div>

                        {/* Metadata & Narrative Card (Apple Frosted Glass Sidebar) */}
                        <div className="lg:col-span-4 p-8 lg:p-10 flex flex-col justify-between bg-gradient-to-b from-white/[0.04] to-transparent border-t lg:border-t-0 lg:border-l border-white/10 h-full">
                            <div>
                                <div className="mb-4">
                                    <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                                        Project {selectedProject.id} / {String(PROJECTS.length).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="text-2xl lg:text-3xl font-semibold text-white tracking-tight leading-tight mb-4">
                                    {selectedProject.title}
                                </h3>

                                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                                    {selectedProject.description}
                                </p>

                                {/* Highlights Pill */}
                                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 mb-6">
                                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                                        A closer look
                                    </span>
                                    <p className="text-xs font-medium text-neutral-200">
                                        {selectedProject.highlights}
                                    </p>
                                </div>

                                {/* Tech Stack Tags */}
                                <div className="space-y-2 mb-8">
                                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
                                        What went into it
                                    </span>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.tools.map((t) => (
                                            <span
                                                key={t}
                                                className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 text-[11px] text-neutral-300 font-mono"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-2xl bg-white text-neutral-950 font-semibold text-xs tracking-wide text-center leading-snug hover:bg-neutral-200 transition-colors shadow-lg"
                            >
                                <span>Let&apos;s talk about your project</span>
                                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="shrink-0 text-[11px]" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Interactive Project Drawer Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredProjects.map((p) => {
                        const isSelected = selectedProject.id === p.id;
                        return (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => handleSelectProject(p)}
                                className={`text-left group relative p-4 rounded-2xl transition-all duration-300 ${
                                    isSelected
                                        ? "bg-white/[0.08] border border-white/30 shadow-[0_10px_30px_rgba(255,255,255,0.08)] scale-[1.02]"
                                        : "bg-white/[0.02] border border-white/10 hover:border-white/20 hover:bg-white/[0.05]"
                                }`}
                            >
                                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black/60 mb-3 border border-white/5">
                                    <video
                                        src={p.video}
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                                    />
                                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white text-[9px]">
                                        <FontAwesomeIcon icon={faPlay} />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-1">
                                    <span>{p.id}</span>
                                    <span>{p.category}</span>
                                </div>
                                <h4 className="text-sm font-medium text-white truncate group-hover:text-neutral-200">
                                    {p.title}
                                </h4>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
