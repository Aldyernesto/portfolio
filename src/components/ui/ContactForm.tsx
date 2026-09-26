"use client";

import { useState } from "react";
import { BorderBeam } from "./BorderBeam";

export default function ContactForm() {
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

            if (!response.ok) {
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
        <div className="relative group">
            {/* Outer Glow Background */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />

            <div className="relative p-8 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 overflow-hidden">
                {/* Border Beam Animation - Replaced with Global Component */}
                <BorderBeam size={250} duration={12} delay={9} colorFrom="#06b6d4" colorTo="#06b6d4" />

                {/* Inner Border Mask to Clean Edges - No longer strictly needed with the component's masking, but kept for background opacity */}
                <div className="absolute inset-[1px] rounded-2xl bg-black/90 z-0" />

                {/* Decorative Tech Elements - Re-added on top of mask */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 z-10" />
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-cyan-500/30 rounded-br-2xl z-10" />
                <div className="absolute top-4 right-4 flex gap-2 z-10">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse delay-75" />
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse delay-150" />
                </div>

                <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                    <div className="group">
                        <label htmlFor="name" className="block text-xs font-bold tracking-[0.2em] text-cyan-400 mb-2 uppercase">
                        // Identification_Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="w-full p-4 bg-black/50 border border-white/10 rounded-lg text-white placeholder-white/20 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition-all duration-300 hover:border-cyan-500/50"
                            placeholder="ENTER_NAME"
                            required
                        />
                    </div>
                    <div className="group">
                        <label htmlFor="email" className="block text-xs font-bold tracking-[0.2em] text-cyan-400 mb-2 uppercase">
                        // Comm_Channel_Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="w-full p-4 bg-black/50 border border-white/10 rounded-lg text-white placeholder-white/20 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition-all duration-300 hover:border-cyan-500/50"
                            placeholder="ENTER_EMAIL"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="group">
                            <label htmlFor="company" className="block text-xs font-bold tracking-[0.2em] text-cyan-400 mb-2 uppercase">
                            // Entity_Name
                            </label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                className="w-full p-4 bg-black/50 border border-white/10 rounded-lg text-white placeholder-white/20 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition-all duration-300 hover:border-cyan-500/50"
                                placeholder="ENTER_COMPANY"
                            />
                        </div>
                        <div className="group">
                            <label htmlFor="budget" className="block text-xs font-bold tracking-[0.2em] text-cyan-400 mb-2 uppercase">
                            // Resource_Alloc
                            </label>
                            <select
                                id="budget"
                                name="budget"
                                className="w-full p-4 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition-all duration-300 appearance-none hover:border-cyan-500/50"
                            >
                                <option value="" className="bg-black">SELECT_RANGE</option>
                                <option value="project" className="bg-black">PROJECT_BASED</option>
                                <option value="fulltime" className="bg-black">FULL_TIME</option>
                                <option value="high" className="bg-black">HIGH_BUDGET</option>
                            </select>
                        </div>
                    </div>
                    <div className="group">
                        <label htmlFor="message" className="block text-xs font-bold tracking-[0.2em] text-cyan-400 mb-2 uppercase">
                        // Transmission_Data
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            className="w-full p-4 bg-black/50 border border-white/10 rounded-lg text-white placeholder-white/20 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition-all duration-300 hover:border-cyan-500/50"
                            placeholder="INITIATE_MESSAGE_SEQUENCE..."
                            required
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full relative group overflow-hidden bg-white text-black font-bold py-4 rounded-lg hover:bg-cyan-400 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-transparent bg-clip-padding"
                    >
                        {/* Button Shine Border */}
                        <div className="absolute inset-0 p-[2px] rounded-lg bg-gradient-to-r from-transparent via-cyan-500 to-transparent bg-[length:200%_auto] animate-shine opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

                        <span className="relative z-10 tracking-[0.2em] uppercase">
                            {status === "loading" ? "TRANSMITTING..." : "INITIATE_TRANSMISSION"}
                        </span>
                        <div className="absolute inset-0 bg-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                    </button>

                    {status === "success" && (
                        <div className="p-4 border border-green-500/30 bg-green-500/10 rounded text-green-400 text-center text-sm tracking-widest uppercase">
                        // Transmission_Successful
                        </div>
                    )}
                    {status === "error" && (
                        <div className="p-4 border border-red-500/30 bg-red-500/10 rounded text-red-400 text-center text-sm tracking-widest uppercase">
                        // Error: {errorMessage}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}
