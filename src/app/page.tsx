import ContactForm from "@/components/ui/ContactForm";
import Image from "next/image";
import { Navbar } from "@/components/ui/Navbar";
import ScrollHero from "@/components/sections/ScrollHero";
import AppleServices from "@/components/sections/AppleServices";
import AppleWorkTheater from "@/components/sections/AppleWorkTheater";
import AppleProcess from "@/components/sections/AppleProcess";
import Products from "@/components/sections/Products";
import { Footer } from "@/components/ui/Footer";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles, faQuoteLeft } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between bg-[#060608] text-neutral-100 selection:bg-neutral-800 selection:text-white">
            <Navbar />
            <ScrollHero />

            {/* Value Proposition / Designer Philosophy */}
            <section className="w-full py-28 px-6 md:px-12 bg-[#060608] relative overflow-hidden border-b border-white/[0.06]">
                {/* Ambient Radial Spotlight */}
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[160px] pointer-events-none" />

                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">
                    <div className="flex-1 text-left order-2 md:order-1">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-400 mb-6 specular-highlight">
                            <FontAwesomeIcon icon={faWandMagicSparkles} className="text-[10px] text-neutral-400" />
                            <span className="uppercase tracking-[0.2em] font-mono text-[11px]">A little about me</span>
                        </div>

                        <AnimatedText
                            text="I’m Aldi, the person behind Aldyernesto. These days I build software products, from the first spec to production. I came to it from 3D and motion design, so I care about how a product looks and feels as much as how it works."
                            highlight="I’m Aldi"
                            className="text-2xl sm:text-3xl md:text-5xl font-medium text-white leading-tight tracking-[-0.02em]"
                            highlightClassName="text-titanium underline decoration-white/20 underline-offset-8"
                        />

                        <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-neutral-400 border-t border-white/[0.06] pt-6">
                            <div>
                                <span className="font-semibold text-white block text-sm">4 products</span>
                                <span>Live and in use</span>
                            </div>
                            <div className="h-6 w-[1px] bg-white/10" />
                            <div>
                                <span className="font-semibold text-white block text-sm">Rust · Next.js · Flutter</span>
                                <span>My everyday stack</span>
                            </div>
                            <div className="h-6 w-[1px] bg-white/10" />
                            <div>
                                <span className="font-semibold text-white block text-sm">3D &amp; motion</span>
                                <span>Doing 3D work since 2017</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 flex justify-center order-1 md:order-2 relative">
                        <div className="relative w-[300px] h-[380px] sm:w-[380px] sm:h-[480px] md:w-[440px] md:h-[540px] rounded-3xl overflow-hidden bg-gradient-to-b from-white/[0.05] to-transparent p-2 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] specular-highlight">
                            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#0a0a0e]">
                                <Image
                                    src="/images/hero_avatar.png"
                                    alt="Aldi Noorzaman, AI product engineer and 3D motion designer"
                                    fill
                                    className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                        <span className="text-[11px] font-mono text-neutral-300">Aldi · AI product engineer</span>
                                    </div>
                                    <span className="text-[10px] font-mono text-neutral-400 uppercase">Bogor, Indonesia</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Software products (primary work) */}
            <Products />

            {/* Core Capabilities (Apple 3D Glass Bento Grid) */}
            <AppleServices />

            {/* Selected Works (Apple Work Theater with Full Video Player) */}
            <AppleWorkTheater />

            {/* Production Pipeline & Verified Toolchain */}
            <AppleProcess />

            {/* Contact & Inquiries (Apple Frosted Glass Form) */}
            <section className="w-full relative bg-[#060608] py-28 px-6 md:px-12" id="contact">
                {/* Background Atmosphere */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-white/[0.015] blur-[150px] rounded-full" />
                </div>

                <div className="max-w-4xl mx-auto relative z-10">
                    <ContactForm emailReady={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && process.env.CONTACT_TO_EMAIL)} />
                </div>
            </section>

            {/* Apple Minimalist Footer */}
            <Footer />
        </main>
    );
}
