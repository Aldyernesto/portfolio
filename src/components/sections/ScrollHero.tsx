"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Apple-style scroll-scrubbed hero.
 * A sequence of WebP frames (extracted from cocu-earbuds-1.mp4) is drawn onto a
 * <canvas>. As the user scrolls through the tall "track", we map scroll progress
 * to a frame index — giving a faux-3D camera move without any WebGL/3D runtime.
 */

const FRAME_COUNT = 151;
const TRACK_VH = 400; // height of the scroll track in viewport heights
const framePath = (i: number) =>
    `/sequence/cocu/frame_${String(i).padStart(4, "0")}.webp`;

// map x from [a,b] -> [0,1], clamped
const range = (x: number, a: number, b: number) =>
    Math.min(1, Math.max(0, (x - a) / (b - a)));

export default function ScrollHero() {
    const trackRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const frameRef = useRef(0); // current (float) frame index

    const [progress, setProgress] = useState(0);
    const [loaded, setLoaded] = useState(0);
    const [started, setStarted] = useState(false); // first frame painted

    // Draw the given frame index in "cover" mode, falling back to the nearest
    // already-loaded frame so fast scrolls never flash an empty canvas.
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

    // Preload every frame. Total payload is tiny (~1.8MB WebP), so we just fetch
    // them all and reveal the hero as soon as frame 1 is ready.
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

    // Scroll → frame mapping, throttled to one update per animation frame.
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

    // Overlay choreography driven by scroll progress.
    const titleOut = range(progress, 0.0, 0.22);
    const cueOut = range(progress, 0.0, 0.06);
    const tagIn = range(progress, 0.42, 0.55);
    const tagOut = range(progress, 0.82, 0.95);
    const tagOpacity = Math.min(tagIn, 1 - tagOut);

    return (
        <section ref={trackRef} style={{ height: `${TRACK_VH}vh` }} className="relative w-full">
            {/* Pinned stage */}
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
                <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

                {/* Readability gradients */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#050505]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />

                {/* Scene 1 — intro headline */}
                <div
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center text-white"
                    style={{
                        opacity: 1 - titleOut,
                        transform: `translateY(${titleOut * -60}px) scale(${1 - titleOut * 0.06})`,
                        filter: `blur(${titleOut * 6}px)`,
                        pointerEvents: titleOut > 0.5 ? "none" : "auto",
                    }}
                >
                    <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-cyan-400/80">
                        {"// Motion Designer & Animator"}
                    </p>
                    <h1 className="mb-6 text-6xl font-bold leading-none tracking-tighter drop-shadow-2xl md:text-9xl">
                        I MAKE
                        <br />
                        <span className="bg-gradient-to-r from-cyan-300 via-white to-cyan-300 bg-clip-text text-transparent">
                            THINGS MOVE
                        </span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg font-light tracking-wide text-white/85 drop-shadow-lg md:text-2xl">
                        Motion designer & animator crafting cinematic motion graphics, 3D animation, and kinetic stories for brands that refuse to sit still.
                    </p>
                </div>

                {/* Scene 2 — mid-scroll tagline */}
                <div
                    className="absolute inset-0 z-20 flex items-center justify-center px-4 text-center"
                    style={{ opacity: tagOpacity, pointerEvents: "none" }}
                >
                    <h2 className="text-4xl font-bold tracking-tighter text-white drop-shadow-2xl md:text-7xl">
                        Crafted frame by frame.
                        <br />
                        <span className="text-cyan-400">Built to move people.</span>
                    </h2>
                </div>

                {/* Scroll cue */}
                <div
                    className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-2"
                    style={{ opacity: 1 - cueOut }}
                >
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">Scroll</span>
                    <span className="flex h-9 w-5 justify-center rounded-full border border-white/30 pt-1.5">
                        <span className="h-1.5 w-1 animate-bounce rounded-full bg-cyan-400" />
                    </span>
                </div>

                {/* Loading overlay (fades out once the first frame is ready) */}
                <div
                    className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-[#050505] transition-opacity duration-700"
                    style={{ opacity: started ? 0 : 1, pointerEvents: started ? "none" : "auto" }}
                >
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400/70">Loading experience</span>
                    <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
                        <div
                            className="h-full bg-cyan-400 transition-[width] duration-200"
                            style={{ width: `${(loaded / FRAME_COUNT) * 100}%` }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
