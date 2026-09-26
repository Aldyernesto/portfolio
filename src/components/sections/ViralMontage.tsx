"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const PhoneMockup = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="relative mx-auto border-gray-900 bg-black border-[12px] rounded-[3rem] h-[700px] w-[380px] shadow-2xl flex flex-col justify-start overflow-hidden group transition-all duration-500 hover:scale-[1.01] hover:border-cyan-500/40 hover:shadow-[0_0_60px_rgba(6,182,212,0.15)] ring-1 ring-white/5">
            {/* Dynamic Island / Notch area */}
            <div className="absolute top-0 w-full h-8 z-20 flex justify-center items-start pointer-events-none">
                <div className="h-7 w-32 bg-black rounded-b-3xl flex justify-center items-center px-4 shadow-lg border-b border-white/5">
                    <div className="w-20 h-1.5 rounded-full bg-gray-800/50" />
                </div>
            </div>

            {/* Screen Content */}
            <div className="flex-1 w-full h-full relative bg-white overflow-hidden rounded-[2.2rem]">
                {/* We set bg-white to blend with standard IG embeds */}
                <div className="w-full h-full overflow-y-auto scrollbar-hide">
                    {children}
                </div>
            </div>

            {/* Luxurious Glass Reflections & Sheen */}
            <div className="absolute inset-0 pointer-events-none z-30 rounded-[2.8rem]">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
            </div>

            {/* Bottom Home Indicator */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-36 h-1.5 bg-black/20 backdrop-blur-md rounded-full z-30" />
        </div>
    );
};

export default function ViralMontage() {
    useEffect(() => {
        // Load Instagram Embed Script
        const script = document.createElement("script");
        script.src = "//www.instagram.com/embed.js";
        script.async = true;
        document.body.appendChild(script);

        // Process embeds after script load
        script.onload = () => {
            // @ts-ignore
            if (window.instgrm) {
                // @ts-ignore
                window.instgrm.Embeds.process();
            }
        };

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const embeds = [
        "https://www.instagram.com/reel/DRhKfYaF9Rj/",
        "https://www.instagram.com/reel/DR23pqKE-ls/",
        "https://www.instagram.com/reel/DQ9Ge9ID8IQ/",
        "https://www.instagram.com/reel/DQJuvTBE7wh/",
        "https://www.instagram.com/reel/DRD5A_wj3CD/",
    ];

    return (
        <section className="py-32 relative overflow-hidden bg-[#050505]">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-cyan-500/5 blur-[150px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-purple-500/5 blur-[150px] rounded-full mix-blend-screen" />
            </div>

            <div className="container mx-auto px-4 mb-20 text-center relative z-20">
                <h2 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 tracking-tighter mb-6">
                    MOMENTS IN MOTION
                </h2>
                <div className="flex items-center justify-center gap-4">
                    <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-cyan-500" />
                    <p className="text-cyan-400 tracking-[0.3em] text-xs font-bold uppercase">
                        CURATED_VIRALITY
                    </p>
                    <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-500" />
                </div>
            </div>

            {/* Scrollable Container */}
            <div className="flex overflow-x-auto gap-12 px-8 pb-16 snap-x snap-mandatory scrollbar-hide items-center justify-start md:justify-center perspective-[2000px]">
                {embeds.map((url, idx) => (
                    <div key={idx} className="snap-center shrink-0">
                        <PhoneMockup>
                            <blockquote
                                className="instagram-media"
                                data-instgrm-captioned
                                data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
                                data-instgrm-version="14"
                                style={{
                                    background: "#FFF",
                                    border: 0,
                                    borderRadius: 0,
                                    boxShadow: "none",
                                    margin: 0,
                                    maxWidth: "100%",
                                    minWidth: "100%",
                                    width: "100%",
                                }}
                            />
                        </PhoneMockup>
                    </div>
                ))}
            </div>
        </section>
    );
}
