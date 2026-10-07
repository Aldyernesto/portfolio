import Link from "next/link";
import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRight,
    faFilm,
    faArrowLeft,
    faPlay,
} from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
    title: "Selected Work — Aldyernesto | 3D Product & Motion",
    description:
        "Watch Aldi's 3D product reveals, card animations, and brand films, including Blender work and an Elixir honey simulation made with 3ds Max and Phoenix.",
    openGraph: {
        url: "https://aldyernesto.my.id/work",
        title: "Selected Work — Aldyernesto",
        description: "Product reveals, card animation, and brand films. See the work up close.",
        images: [{ url: "/images/share-work-v2.jpg", width: 1200, height: 630, alt: "Selected work by Aldyernesto — product films and motion design" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Selected Work — Aldyernesto",
        description: "Product reveals, card animation, and brand films. See the work up close.",
        images: ["/images/share-work-v2.jpg"],
    },
};

const FEATURED = [
    {
        no: "01",
        title: "Zam Phone — Product Reveal",
        tag: "3D Product Motion",
        video: "/video/Zam Phone Prototype 2.mp4",
        desc: "I used close-ups to show the phone's camera, finish, and shape before revealing the complete concept.",
    },
    {
        no: "02",
        title: "Cocu — Wireless Earbuds",
        tag: "3D Product Motion",
        video: "/video/cocu-earbuds-1.mp4",
        desc: "A closer look at the earbuds and charging case, with the product taking center stage.",
    },
    {
        no: "03",
        title: "Card Animation v1 — Motion Study",
        tag: "Card Motion",
        video: "/video/Card Animation v1.mp4",
        desc: "A motion study that gives card designs more presence through light, texture, and detail shots.",
    },
    {
        no: "04",
        title: "Simulasi Elixir — Honey Fluid",
        tag: "3ds Max + Phoenix",
        video: "/video/simulasi-elixir-v2.mp4",
        desc: "I created the honey-pour animation in 3ds Max with Phoenix; the rest of my 3D workflow is mainly in Blender.",
    },
    {
        no: "05",
        title: "Ayunta — Product Film",
        tag: "Brand Motion",
        video: "/video/Ayunta rev03.mp4",
        desc: "A short bottle film where quiet camera movement and soft studio light let the packaging speak for itself.",
    },
    {
        no: "06",
        title: "HaramainKU: Hajj Brand Film",
        tag: "Brand Film",
        video: "/video/haji-brand-film.mp4",
        desc: "An interview-led brand film for a Hajj travel company, cut from the director's interview and footage from Makkah.",
    },
];

export default function WorkPage() {
    return (
        <main className="min-h-screen bg-[#060608] text-neutral-100 selection:bg-neutral-800 selection:text-white">
            {/* Top bar (Apple Glass Header) */}
            <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0c0c10]/80 backdrop-blur-2xl">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <Link href="/" className="flex items-center gap-3 group">
                        <span className="text-xs font-semibold tracking-wider text-white group-hover:text-neutral-200 transition-colors uppercase">
                            ALDYERNESTO
                        </span>
                        <span className="hidden sm:inline text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                            {"// Product films & motion"}
                        </span>
                    </Link>
                    <div className="flex items-center gap-3">
                        <Link
                            href="/"
                            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-300 hover:text-white bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] transition-colors"
                        >
                            <FontAwesomeIcon icon={faArrowLeft} className="text-[10px]" />
                            <span>Home</span>
                        </Link>
                        <Link
                            href="/#contact"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-neutral-950 transition-all hover:bg-neutral-200 shadow-sm"
                        >
                            <span>Tell me about your project</span>
                            <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
                        </Link>
                    </div>
                </div>
            </header>

            {/* Intro */}
            <section className="mx-auto max-w-6xl px-6 pt-20 pb-12 md:pt-28">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-400 mb-6 specular-highlight">
                    <FontAwesomeIcon icon={faFilm} className="text-[10px] text-neutral-400" />
                    <span className="uppercase tracking-[0.2em] font-mono text-[11px]">Watch the work</span>
                </div>
                <h1 className="max-w-3xl text-4xl sm:text-5xl font-semibold leading-[1.04] tracking-[-0.04em] md:text-7xl">
                    Real work, made with care.
                    <span className="text-titanium">
                        {" "}Take a look.
                    </span>
                </h1>
                <p className="mt-6 max-w-2xl text-base md:text-lg font-normal leading-relaxed text-neutral-400">
                    These are some of the product videos, card animations, and brand films I&apos;ve made. Watch the pieces that feel closest to what you have in mind.
                </p>
            </section>

            {/* Featured pieces */}
            <section className="mx-auto max-w-6xl space-y-24 px-6 pb-28">
                {FEATURED.map((item) => (
                    <article key={item.no} className="group">
                        <div className="mb-5 flex items-end justify-between gap-4">
                            <div>
                                <div className="mb-2 flex items-center gap-3">
                                    <span className="font-mono text-xs text-neutral-400">{item.no} / {String(FEATURED.length).padStart(2, "0")}</span>
                                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-neutral-300">
                                        {item.tag}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl text-white">{item.title}</h2>
                            </div>
                        </div>

                        {/* Video stage — Apple Frosted Container */}
                        <div className="relative flex items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black/80 shadow-[0_20px_60px_rgba(0,0,0,0.8)] specular-highlight transition-all duration-500 group-hover:border-white/20">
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

                        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400">
                            {item.desc}
                        </p>
                    </article>
                ))}
            </section>

            {/* CTA */}
            <section className="relative border-t border-white/[0.08] px-6 py-28 bg-[#040406]">
                <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[600px] -translate-x-1/2 bg-white/[0.02] blur-[120px]" />
                <div className="relative mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-semibold tracking-tight md:text-5xl text-white">
                        See something that feels <span className="text-titanium">close to your idea?</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base text-neutral-400">
                        Tell me what you&apos;re making and which piece caught your eye. We can talk about a version that fits your product.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/#contact"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-neutral-950 transition-all hover:bg-neutral-200"
                        >
                            <span>Tell me about your project</span>
                            <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
                        </Link>
                        <Link
                            href="/"
                            className="rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-neutral-300 transition-all hover:bg-white/[0.08] hover:text-white"
                        >
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
