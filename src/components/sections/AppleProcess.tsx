"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLayerGroup,
    faCompassDrafting,
    faShapes,
    faWandMagicSparkles,
    faSliders,
    faCheckDouble,
    faCircleDot,
} from "@fortawesome/free-solid-svg-icons";

const STEPS = [
    {
        num: "01",
        title: "First, we talk",
        timeline: "Step 01 · Your idea",
        description:
            "Tell me what you're making, who it's for, and where the video will be used. We can work out the visual direction together.",
        icon: faCompassDrafting,
        deliverable: "A shared direction",
    },
    {
        num: "02",
        title: "Then, we find the look",
        timeline: "Step 02 · Visuals",
        description:
            "I explore shapes, materials, and lighting in Blender so you can see where the film is heading before the animation comes together.",
        icon: faShapes,
        deliverable: "Visual previews",
    },
    {
        num: "03",
        title: "I bring it to life",
        timeline: "Step 03 · Motion",
        description:
            "I animate the product and camera with the story in mind, then share a preview so we can refine the pacing.",
        icon: faSliders,
        deliverable: "A motion preview",
    },
    {
        num: "04",
        title: "We finish it together",
        timeline: "Step 04 · Delivery",
        description:
            "After your feedback, I polish the final cut and prepare the agreed video files for the places you'll use them.",
        icon: faCheckDouble,
        deliverable: "Your final video",
    },
];

const TOOLS = [
    { name: "Blender 3D", role: "Modeling & Animation" },
    { name: "Geometry Nodes", role: "Procedural Work in Blender" },
    { name: "Cycles", role: "Blender Rendering" },
    { name: "Eevee", role: "Blender Rendering" },
    { name: "Hard-Surface Modeling", role: "Product Detail" },
    { name: "3ds Max + Phoenix", role: "Elixir Honey Simulation" },
];

export default function AppleProcess() {
    return (
        <section className="relative w-full pt-32 pb-28 px-6 md:px-12 bg-[#060608] scroll-mt-20" id="process">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-300 mb-4 specular-highlight">
                        <FontAwesomeIcon icon={faLayerGroup} className="text-[11px] text-neutral-400" />
                        <span className="uppercase tracking-[0.2em] font-medium text-[11px]">The Production Pipeline</span>
                    </div>

                    <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white mb-6">
                        The process, <span className="text-titanium">without the guesswork.</span>
                    </h2>

                    <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
                        You don&apos;t need a perfect brief to start. We&apos;ll talk through the idea, agree on a direction, and review the work as it takes shape.
                    </p>
                </div>

                {/* 4-Step Glass Pipeline Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {STEPS.map((step) => (
                        <div
                            key={step.num}
                            className="group relative flex flex-col justify-between p-7 rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.015] border border-white/10 backdrop-blur-2xl hover:border-white/20 transition-all duration-300 specular-highlight"
                        >
                            {/* Specular Top Edge */}
                            <div className="absolute top-0 inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-2xl font-mono font-semibold text-neutral-400 group-hover:text-white transition-colors">
                                        {step.num}
                                    </span>
                                    <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white">
                                        <FontAwesomeIcon icon={step.icon} className="text-xs text-neutral-300" />
                                    </div>
                                </div>

                                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                                    {step.timeline}
                                </span>

                                <h3 className="text-xl font-semibold text-white tracking-tight mb-3">
                                    {step.title}
                                </h3>

                                <p className="text-sm text-neutral-400 leading-relaxed mb-6 font-normal">
                                    {step.description}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-white/[0.06]">
                                <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 block mb-1">
                                    What you&apos;ll see
                                </span>
                                <span className="text-xs font-medium text-neutral-200 flex items-center gap-1.5">
                                    <FontAwesomeIcon icon={faCircleDot} className="text-[8px] text-emerald-400" />
                                    {step.deliverable}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Toolchain Floating Glass Capsule */}
                <div className="p-6 md:p-8 rounded-3xl bg-[#0c0c10]/60 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] specular-highlight">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">
                                A note on the tools
                            </span>
                            <h4 className="text-lg font-semibold text-white">
                                Mostly Blender. Phoenix for the Elixir honey film.
                            </h4>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-2">
                            {TOOLS.map((tool) => (
                                <div
                                    key={tool.name}
                                    className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.08] transition-colors"
                                >
                                    <span className="font-semibold">{tool.name}</span>
                                    <span className="text-[10px] text-neutral-400 ml-1.5 hidden sm:inline">
                                        · {tool.role}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
