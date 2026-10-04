"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FOLDERS = [
    {
        id: "01",
        label: "AXION_HEALTH_APP",
        date: "2025-05-18",
        size: "18.1 MB",
        video: "/video/axion-health-tracker.mp4",
        description: "UI motion & product walkthrough for a health-tracking app — clean, techy, conversion-focused.",
    },
    {
        id: "02",
        label: "PIZZA_EXPLAINER",
        date: "2025-04-22",
        size: "2.5 MB",
        video: "/video/pizza-explainer.mp4",
        description: "Papercraft-style explainer animation turning a food brand's story into tactile motion.",
    },
    {
        id: "03",
        label: "ICED_TEA_REVEAL",
        date: "2025-03-30",
        size: "2.7 MB",
        video: "/video/iced-tea.mp4",
        description: "Refreshing product reveal with fluid motion and crisp branding for a beverage launch.",
    },
    {
        id: "04",
        label: "COCU_AUDIO",
        date: "2024-11-15",
        size: "4.6 MB",
        video: "/video/cocu-earbuds-1.mp4",
        description: "Cinematic product reveal sequence for wireless audio peripherals.",
    },
    {
        id: "05",
        label: "ZAM_PHONE_PROTO",
        date: "2024-12-10",
        size: "27.1 MB",
        video: "/video/Zam Phone Prototype 2.mp4",
        description: "High-fidelity product visualization for next-gen mobile device.",
    },
    {
        id: "06",
        label: "CARD_MOTION_V1",
        date: "2024-11-28",
        size: "21.4 MB",
        video: "/video/Card Animation v1.mp4",
        description: "Kinetic typography and 3D card interaction study.",
    },
    {
        id: "07",
        label: "ELIXIR_SIM_V2",
        date: "2024-10-30",
        size: "3.5 MB",
        video: "/video/simulasi-elixir-v2.mp4",
        description: "Fluid simulation and particle effects for beverage branding.",
    },
    {
        id: "08",
        label: "AYUNTA_REV03",
        date: "2024-10-12",
        size: "5.2 MB",
        video: "/video/Ayunta rev03.mp4",
        description: "Character animation and rigging showcase.",
    },
    {
        id: "09",
        label: "SARI_KURMA_PKG",
        date: "2024-09-05",
        size: "6.2 MB",
        video: "/video/Kardus Sari Kurma.mp4",
        description: "Photorealistic packaging visualization.",
    },
    {
        id: "10",
        label: "FOREVER_YOUNG",
        date: "2024-08-20",
        size: "3.0 MB",
        video: "/video/Forever Young.mp4",
        description: "Conceptual motion graphics piece.",
    },
];

export default function FolderVideoGrid() {
    const [activeFolder, setActiveFolder] = useState(FOLDERS[0]);

    return (
        <div className="w-full min-h-screen bg-[#050505] text-cyan-400 p-8 font-mono flex flex-col md:flex-row gap-8 items-start justify-center">

            {/* Sidebar / Folder List */}
            <div className="w-full md:w-1/3 flex flex-col gap-2">
                <h2 className="text-xs font-bold tracking-[0.2em] mb-6 text-white/50 border-b border-white/10 pb-2">
                    {"// SELECTED_WORK"}
                </h2>

                {FOLDERS.map((folder) => (
                    <button
                        key={folder.id}
                        onClick={() => setActiveFolder(folder)}
                        className={`group relative flex items-center justify-between p-4 border border-white/10 rounded-lg transition-all duration-300 hover:bg-white/5 ${activeFolder.id === folder.id
                            ? "bg-cyan-900/20 border-cyan-500/50 text-cyan-300"
                            : "text-white/60"
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            {/* Folder Icon */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className={`w-6 h-6 transition-colors ${activeFolder.id === folder.id ? "text-cyan-400" : "text-white/30 group-hover:text-white/70"
                                    }`}
                            >
                                <path d="M19.5 21a3 3 0 0 0 3-3v-4.5a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h15ZM1.5 10.146V6a3 3 0 0 1 3-3h5.379a2.25 2.25 0 0 1 1.59.659l2.122 2.121c.14.141.331.22.53.22H19.5a3 3 0 0 1 3 3v1.146A4.483 4.483 0 0 0 19.5 9h-15a4.483 4.483 0 0 0-3 1.146Z" />
                            </svg>

                            <div className="text-left">
                                <div className="text-sm font-bold tracking-wide">{folder.label}</div>
                                <div className="text-[10px] opacity-50">{folder.date}</div>
                            </div>
                        </div>

                        <div className="text-[10px] opacity-40 font-light tracking-wider">
                            {folder.size}
                        </div>

                        {/* Active Indicator */}
                        {activeFolder.id === folder.id && (
                            <motion.div
                                layoutId="activeGlow"
                                className="absolute inset-0 rounded-lg bg-cyan-400/5 border border-cyan-400/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                                transition={{ duration: 0.3 }}
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* Preview Window */}
            <div className="w-full md:w-2/3 h-[60vh] md:h-[80vh] relative rounded-xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm">
                {/* Header Bar */}
                <div className="absolute top-0 left-0 w-full h-8 bg-white/5 border-b border-white/10 flex items-center px-4 justify-between z-20">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="text-[10px] tracking-widest text-white/30">
                        PREVIEW_MODE: {activeFolder.label}
                    </div>
                </div>

                {/* Video Content */}
                <div className="absolute inset-0 pt-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFolder.id}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.02 }}
                            transition={{ duration: 0.4 }}
                            className="w-full h-full relative"
                        >
                            <video
                                src={activeFolder.video}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                            {/* Info Overlay */}
                            <div className="absolute bottom-8 left-8 max-w-md">
                                <h3 className="text-2xl font-bold text-white mb-2">{activeFolder.label}</h3>
                                <p className="text-sm text-white/70 leading-relaxed">
                                    {activeFolder.description}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Scanlines / Overlay Effects */}
                <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
                <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-xl" />
            </div>

        </div>
    );
}
