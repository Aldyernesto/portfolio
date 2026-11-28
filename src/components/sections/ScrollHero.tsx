"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCube,
    faWandMagicSparkles,
    faChevronDown,
    faFilm,
    faCode,
} from "@fortawesome/free-solid-svg-icons";

/**
 * Apple-style scroll-scrubbed hero.
 * A sequence of WebP frames is drawn onto a <canvas>.
 * As the user scrolls, scroll progress maps to a frame index giving a
 * smooth, lightweight 3D camera move with zero heavy WebGL dependencies.
 */

const FRAME_COUNT = 151;
const TRACK_VH = 400; // height of the scroll track in viewport heights
const framePath = (i: number) =>
    `/sequence/cocu/frame_${String(i).padStart(4, "0")}.webp`;

const range = (x: number, a: number, b: number) =>
    Math.min(1, Math.max(0, (x - a) / (b - a)));

export default function ScrollHero() {
    const trackRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const frameRef = useRef(0);

    const [progress, setProgress] = useState(0);
    const [loaded, setLoaded] = useState(0);
    const [started, setStarted] = useState(false);

    const draw = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const idx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(index)));
        let img = imagesRef.current[idx];
        if (!img || !img.complete || img.naturalWidth === 0) {
            for (let d = 1; d < FRAME_COUNT; d++) {
                const a = imagesRef.current[idx - d];
                if (a && a.complete && a.naturalWidth) { img = a; break; }
                const b = imagesRef.current[idx + d];
                if (b && b.complete && b.naturalWidth) { img = b; break; }
            }
        }
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const cw = canvas.width;
        const ch = canvas.height;
        const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    }, []);

    const resize = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(window.innerWidth * dpr);
        canvas.height = Math.round(window.innerHeight * dpr);
        draw(frameRef.current);
    }, [draw]);

    useEffect(() => {
        let mounted = true;
        let count = 0;
        const imgs: HTMLImageElement[] = [];
        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new window.Image();
            img.decoding = "async";
            img.src = framePath(i);
            const onDone = () => {
                if (!mounted) return;
                count += 1;
                setLoaded(count);
                if (i === 1) {
                    setStarted(true);
                    draw(frameRef.current);
                }
            };
            img.onload = onDone;
            img.onerror = onDone;
            imgs[i - 1] = img;
        }
        imagesRef.current = imgs;
        return () => { mounted = false; };
    }, [draw]);

    useEffect(() => {
        let raf = 0;
        const onScroll = () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const track = trackRef.current;
                if (!track) return;
                const total = track.offsetHeight - window.innerHeight;
                if (total <= 0) return;
                const p = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / total));
                frameRef.current = p * (FRAME_COUNT - 1);
                draw(frameRef.current);
                setProgress(p);
            });
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", resize);
        resize();
        onScroll();
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", resize);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [draw, resize]);

    const titleOut = range(progress, 0.0, 0.10);
    const cueOut = range(progress, 0.0, 0.06);
    const hudIn = range(progress, 0.15, 0.28);
    const hudOut = range(progress, 0.85, 0.96);
    const hudOpacity = Math.min(hudIn, 1 - hudOut);

    return (
        <section ref={trackRef} style={{ height: `${TRACK_VH}vh` }} className="relative w-full">
            {/* Pinned Stage */}
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#060608]">
                <canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />

                {/* Subtle Apple Cinema Vignette & Gradients */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060608]/70 via-transparent to-[#060608]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#060608] via-[#060608]/80 to-transparent" />

                {/* Ambient Radial Spotlight */}
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.02] rounded-full blur-[140px]" />

                {/* Scene 1 — Apple Pro Intro Headline */}
                <div
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
                    style={{
                        opacity: 1 - titleOut,
                        transform: `translateY(${titleOut * -50}px) scale(${1 - titleOut * 0.04})`,
                        filter: `blur(${titleOut * 4}px)`,
                        pointerEvents: titleOut > 0.5 ? "none" : "auto",
                    }}
                >
                    {/* Glass Tag Pill */}
                    <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)] specular-highlight">
                        <FontAwesomeIcon icon={faCube} className="text-xs text-neutral-300" />
                        <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-neutral-300">
                            <span className="hidden sm:inline">Aldi Noorzaman · </span>AI Product Engineer
                        </span>
                    </div>

                    <h1 className="mb-6 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.04em] leading-[1.02] max-w-6xl text-balance">
                        <span className="text-titanium">I build software products</span>
                        <br />
                        <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                            worth a closer look.
                        </span>
                    </h1>

                    <p className="mx-auto max-w-2xl text-base md:text-xl font-normal leading-relaxed text-neutral-300">
                        I design and ship production apps end-to-end with AI-assisted development. Before software, I spent years making 3D product films. The earbuds film playing behind this text is one of mine.
                    </p>

                    {/* Quick Specs Pill */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-neutral-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>4 products live</span>
                        </div>
                        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-neutral-300">
                            <FontAwesomeIcon icon={faCode} className="text-[10px] text-neutral-400" />
                            <span>Rust · Next.js · Flutter</span>
                        </div>
                        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-neutral-300">
                            <FontAwesomeIcon icon={faFilm} className="text-[10px] text-neutral-400" />
                            <span>3D film made in Blender</span>
                        </div>
                    </div>
                </div>

                {/* Scene 2 — Apple Cinema HUD (Unobtrusive Floating Glass Edge Badges) */}
                {/* Center of canvas remains 100% UNCLUTTERED so the 3D model and its baked-in "COCU C1" text shine with zero collision */}
                <div
                    className="absolute inset-x-6 md:inset-x-12 bottom-12 z-20 flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-none transition-opacity duration-300"
                    style={{
                        opacity: hudOpacity,
                        transform: `translateY(${(1 - hudIn) * 20}px)`,
                    }}
                >
                    {/* Left HUD: Hardware / 3D Spec Pill */}
                    <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0c0c10]/80 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.6)] specular-highlight">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                        <div className="flex flex-col text-left">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                                The piece you&apos;re watching
                            </span>
                            <span className="text-xs font-semibold text-white">
                                Cocu C1 · Wireless earbuds
                            </span>
                        </div>
                    </div>

                    {/* Right HUD: Camera & Frame Index */}
                    <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0c0c10]/80 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.6)] specular-highlight">
                        <div className="flex flex-col text-right">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                                See more below
                            </span>
                            <span className="text-xs font-semibold text-neutral-200">
                                Products · 3D work
                            </span>
                        </div>
                        <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-xs">
                            <FontAwesomeIcon icon={faCube} />
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator Cue (Apple Style Glass Capsule) */}
                <div
                    className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-300 pointer-events-none"
                    style={{ opacity: 1 - cueOut }}
                >
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/10 text-neutral-400">
                        <span className="text-[10px] font-medium tracking-[0.2em] uppercase">Scroll to watch the film</span>
                        <FontAwesomeIcon icon={faChevronDown} className="text-[10px] animate-bounce" />
                    </div>
                </div>

                {/* Smooth Loading Experience Capsule */}
                <div
                    className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-[#060608] transition-opacity duration-700"
                    style={{ opacity: started ? 0 : 1, pointerEvents: started ? "none" : "auto" }}
                >
                    <div className="p-6 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 flex flex-col items-center gap-3">
                        <span className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
                            Loading the film
                        </span>
                        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
                            <div
                                className="h-full bg-white transition-[width] duration-200"
                                style={{ width: `${(loaded / FRAME_COUNT) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
