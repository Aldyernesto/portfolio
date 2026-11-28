"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CirclingBorderLight } from "@/components/ui/CirclingBorderLight";
import {
    faPaperPlane,
    faUser,
    faEnvelope,
    faBuilding,
    faSliders,
    faCommentDots,
    faCheckCircle,
    faTriangleExclamation,
    faCircleNotch,
} from "@fortawesome/free-solid-svg-icons";

export default function ContactForm({ emailReady }: { emailReady: boolean }) {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok || result.success !== true) {
                let message = result.error || "Something went wrong";
                if (result.details) {
                    if (Array.isArray(result.details)) {
                        message = result.details.map((err: any) => `${err.path.join('.')}: ${err.message}`).join(", ");
                    } else if (typeof result.details === 'string') {
                        message = result.details;
                    } else {
                        message = JSON.stringify(result.details);
                    }
                }
                throw new Error(message);
            }

            setStatus("success");
            (e.target as HTMLFormElement).reset();
        } catch (error) {
            console.error(error);
            setStatus("error");
            setErrorMessage(error instanceof Error ? error.message : "Failed to send message");
        }
    }

    return (
        <div className="relative group max-w-2xl mx-auto">
            {/* Apple Frosted Glass Enclosure */}
            <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-b from-white/[0.05] to-white/[0.015] backdrop-blur-2xl border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.6)] specular-highlight overflow-hidden">
                {/* Smooth Circling Border Lighting */}
                <CirclingBorderLight duration={10} color="rgba(255, 255, 255, 0.9)" />

                {/* Hairline Specular Reflection */}
                <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

                <div className="mb-8 text-center md:text-left">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">
                        Say hello
                    </span>
                    <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                        Let&apos;s talk about your idea
                    </h3>
                    <p className="text-sm text-neutral-400 mt-2">
                        Hiring for a product or engineering role, need an app built, or want a 3D film for a launch? Tell me what you&apos;re working on. It doesn&apos;t need to be fully figured out.
                    </p>
                    {emailReady && (
                        <p className="text-xs text-neutral-400 mt-3">
                            Prefer a message? Find me on <a href="https://www.linkedin.com/in/aldi-noorzaman-027945193" target="_blank" rel="noopener noreferrer" className="text-neutral-200 underline underline-offset-2 hover:text-white">LinkedIn</a> or <a href="https://www.instagram.com/aldyernesto" target="_blank" rel="noopener noreferrer" className="text-neutral-200 underline underline-offset-2 hover:text-white">Instagram</a>.
                        </p>
                    )}
                </div>

                    {emailReady ? (
                        <form className="space-y-5 relative z-10" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="name" className="block text-xs font-medium text-neutral-300 mb-2 flex items-center gap-2">
                                <FontAwesomeIcon icon={faUser} className="text-[10px] text-neutral-500" />
                                <span>Your Name</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-200"
                                placeholder="Your name"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-xs font-medium text-neutral-300 mb-2 flex items-center gap-2">
                                <FontAwesomeIcon icon={faEnvelope} className="text-[10px] text-neutral-500" />
                                <span>Email Address</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-200"
                                placeholder="name@company.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="company" className="block text-xs font-medium text-neutral-300 mb-2 flex items-center gap-2">
                                <FontAwesomeIcon icon={faBuilding} className="text-[10px] text-neutral-500" />
                                <span>Company or brand (optional)</span>
                            </label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-200"
                                placeholder="If you have one"
                            />
                        </div>

                        <div>
                            <label htmlFor="budget" className="block text-xs font-medium text-neutral-300 mb-2 flex items-center gap-2">
                                <FontAwesomeIcon icon={faSliders} className="text-[10px] text-neutral-500" />
                                <span>What are you looking for?</span>
                            </label>
                            <select
                                id="budget"
                                name="budget"
                                className="w-full px-4 py-3 rounded-xl bg-[#0f0f14] border border-white/10 text-white text-sm focus:outline-none focus:border-white/30 transition-all duration-200"
                            >
                                <option value="Full-time or contract role">A full-time or contract role</option>
                                <option value="Web or mobile app">A web or mobile app</option>
                                <option value="3D product video">3D product video</option>
                                <option value="Card animation">Card animation</option>
                                <option value="Short brand film">Short brand film</option>
                                <option value="Not sure yet">Not sure yet</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-xs font-medium text-neutral-300 mb-2 flex items-center gap-2">
                            <FontAwesomeIcon icon={faCommentDots} className="text-[10px] text-neutral-500" />
                            <span>A little about your project</span>
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-200"
                            placeholder="What are you working on, and where do I fit in? A rough idea and timeline are enough to start."
                            required
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full relative flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-white text-neutral-950 font-semibold text-sm hover:bg-neutral-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_10px_30px_rgba(255,255,255,0.15)] group"
                    >
                        {status === "loading" ? (
                            <>
                                <FontAwesomeIcon icon={faCircleNotch} className="animate-spin text-sm" />
                                <span>Sending your message...</span>
                            </>
                        ) : (
                            <>
                                <span>Send your message</span>
                                <FontAwesomeIcon icon={faPaperPlane} className="text-xs group-hover:translate-x-0.5 transition-transform duration-200" />
                            </>
                        )}
                    </button>

                    {status === "success" && (
                        <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 flex items-center gap-3 text-sm">
                            <FontAwesomeIcon icon={faCheckCircle} className="text-emerald-400" />
                            <span>Thanks for reaching out. Your message was sent; I&apos;ll be in touch after I&apos;ve had a chance to read it.</span>
                        </div>
                    )}
                    {status === "error" && (
                        <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 flex items-center gap-3 text-sm">
                            <FontAwesomeIcon icon={faTriangleExclamation} className="text-red-400" />
                            <span>{errorMessage}</span>
                            <a href="https://www.instagram.com/aldyernesto" target="_blank" rel="noopener noreferrer" className="ml-auto shrink-0 underline underline-offset-2 hover:text-white">Open Instagram</a>
                        </div>
                    )}
                        </form>
                    ) : (
                        <div className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm text-neutral-300">
                            <p>For now, the best way to reach me is a direct message. Tell me a little about what you&apos;re working on: a role, an app, or a 3D film.</p>
                            <div className="mt-5 flex flex-wrap gap-3">
                                <a href="https://www.linkedin.com/in/aldi-noorzaman-027945193" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950 transition-colors hover:bg-neutral-200">
                                    Message me on LinkedIn
                                </a>
                                <a href="https://www.instagram.com/aldyernesto" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 font-semibold text-neutral-200 transition-colors hover:bg-white/[0.08] hover:text-white">
                                    Instagram
                                </a>
                            </div>
                        </div>
                    )}
            </div>
        </div>
    );
}
