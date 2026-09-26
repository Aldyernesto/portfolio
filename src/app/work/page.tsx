import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Selected Work — Aldyernesto | Motion Designer",
    description:
        "A focused reel of motion design work — app promos, explainers, and product reveals crafted to move brands.",
};

const FEATURED = [
    {
        no: "01",
        title: "AXION — Health App Promo",
        tag: "App / UI Motion",
        video: "/video/axion-health-tracker.mp4",
        desc: "Sleek UI animation and a product walkthrough that makes a health-tracking app feel effortless and premium.",
    },
    {
        no: "02",
        title: "Pizza — Paper-Style Explainer",
        tag: "Explainer Animation",
        video: "/video/pizza-explainer.mp4",
        desc: "A warm, tactile papercraft explainer that turns a food brand's story into motion you actually want to finish.",
    },
    {
        no: "03",
        title: "Iced Tea — Product Reveal",
        tag: "Product Animation",
        video: "/video/iced-tea.mp4",
        desc: "A refreshing product reveal with fluid motion and crisp branding, built for a beverage launch.",
    },
    {
        no: "04",
        title: "Cocu — Audio Product Reveal",
        tag: "Product Animation",
        video: "/video/cocu-earbuds-1.mp4",
        desc: "Cinematic product reveal for wireless earbuds — the same camera energy powering this site's hero.",
    },
];

export default function WorkPage() {
    return (
        <main className="min-h-screen bg-[#050505] text-white">
            {/* Top bar */}
            <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <Link href="/" className="flex items-center gap-2 group">
                        <span className="text-sm font-bold tracking-[0.2em] text-white group-hover:text-cyan-400 transition-colors">
                            ALDYERNESTO
                        </span>
                        <span className="hidden sm:inline text-[10px] font-medium uppercase tracking-[0.3em] text-white/40">
                            Motion Designer
                        </span>
                    </Link>
                    <Link
                        href="/#contact"
                        className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-cyan-300 transition-all hover:bg-cyan-500/20 hover:border-cyan-400"
                    >
                        Start a project
                    </Link>
                </div>
            </header>

            {/* Intro */}
            <section className="mx-auto max-w-6xl px-6 pt-20 pb-12 md:pt-28">
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.4em] text-cyan-400/80">
                    {"// Selected Work"}
                </p>
                <h1 className="max-w-3xl text-5xl font-bold leading-[0.95] tracking-tighter md:text-7xl">
                    Motion that makes brands
                    <span className="bg-gradient-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent">
                        {" "}impossible to scroll past.
                    </span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-white/70">
                    A short, curated reel — four pieces hand-picked for the brands I want to work with.
                    Animation, explainers, and product reveals, designed to convert attention into action.
                </p>
            </section>

            {/* Featured pieces */}
            <section className="mx-auto max-w-6xl space-y-24 px-6 pb-28">
                {FEATURED.map((item) => (
                    <article key={item.no} className="group">
                        <div className="mb-5 flex items-end justify-between gap-4">
                            <div>
                                <div className="mb-2 flex items-center gap-3">
                                    <span className="font-mono text-xs text-cyan-400/70">{item.no} / 04</span>
                                    <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/60">
                                        {item.tag}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight md:text-4xl">{item.title}</h2>
                            </div>
                        </div>

                        {/* Video stage — letterboxed so any aspect ratio looks clean */}
                        <div className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_0_60px_rgba(6,182,212,0.06)] transition-all duration-500 group-hover:border-cyan-500/30 group-hover:shadow-[0_0_80px_rgba(6,182,212,0.15)]">
                            <video
                                src={item.video}
                                autoPlay
                                loop
                                muted
                                playsInline
                                controls
                                preload="metadata"
                                className="max-h-[72vh] w-auto max-w-full"
                            />
                        </div>

                        <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/65">
                            {item.desc}
                        </p>
                    </article>
                ))}
            </section>

            {/* CTA */}
            <section className="relative border-t border-white/10 px-6 py-28">
                <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[600px] -translate-x-1/2 bg-cyan-500/10 blur-[120px]" />
                <div className="relative mx-auto max-w-3xl text-center">
                    <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">
                        Want one like this for your brand?
                    </h2>
                    <p className="mx-auto mt-5 max-w-xl text-lg font-light text-white/70">
                        Tell me about your product. I&apos;ll turn it into motion people stop to watch.
                    </p>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/#contact"
                            className="rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition-all hover:bg-cyan-400"
                        >
                            Start a project →
                        </Link>
                        <Link
                            href="/"
                            className="rounded-full border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white/80 transition-all hover:border-white/50 hover:text-white"
                        >
                            See full site
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
