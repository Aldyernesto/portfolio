import ContactForm from "@/components/ui/ContactForm";
import Image from "next/image";
import FolderVideoGrid from "@/components/ui/FolderVideoGrid";
import { Neon3DCard } from "@/components/ui/Neon3DCard";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Navbar } from "@/components/ui/Navbar";
import ScrollHero from "@/components/sections/ScrollHero";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between bg-[#050505]">
            <Navbar />
            <ScrollHero />

            <section className="w-full py-24 px-4 bg-[#050505] overflow-hidden">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="flex-1 text-left order-2 md:order-1">
                        <AnimatedText
                            text='I am a motion designer who turns static ideas into motion that breathes. From kinetic typography to 3D animation, I craft movement that makes brands impossible to scroll past.'
                            highlight="motion designer"
                            className="text-2xl md:text-5xl font-medium text-white leading-relaxed"
                            highlightClassName="text-cyan-400"
                        />
                    </div>
                    <div className="flex-1 flex justify-center order-1 md:order-2 relative">
                        <div className="relative w-[350px] h-[450px] md:w-[500px] md:h-[600px] grayscale hover:grayscale-0 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cyan-500/10 blur-[100px] rounded-full -z-10" />
                            <Image
                                src="/images/hero_avatar.png"
                                alt="Hero Avatar"
                                fill
                                className="object-cover object-top [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full py-20 px-4 md:px-10 bg-[#050505]" id="solutions">
                <div className="text-center mb-20">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white mb-4">
                        SERVICES
                    </h2>
                    <div className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-cyan-500 to-transparent mb-6" />
                    <p className="text-cyan-400/60 tracking-[0.3em] text-sm font-bold uppercase">
                        // WHAT_I_CRAFT
                    </p>
                </div>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Neon3DCard
                        title="Motion Graphics"
                        description="Kinetic typography, animated logos, and graphic systems that give your brand a living pulse."
                        image="/images/bento_journey.png"
                        color="#00ffff"
                    />
                    <Neon3DCard
                        title="3D & VFX"
                        description="Cinematic 3D animation, product reveals, and visual effects that turn concepts into spectacle."
                        image="/images/bento_3d_vis.png"
                        color="#ff00ff"
                    />
                    <Neon3DCard
                        title="Brand & Social"
                        description="Scroll-stopping reels, explainers, and brand films crafted to hold attention frame after frame."
                        image="/images/bento_graphic_design.png"
                        color="#00ff00"
                    />
                </div>
            </section>

            <section className="w-full min-h-screen relative bg-[#050505]" id="work">
                <FolderVideoGrid />
            </section>

            <section className="w-full relative bg-[#050505] pb-20 pt-40" id="contact">
                {/* Glassy Transition Overlay */}
                <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#050505] to-transparent z-10 pointer-events-none" />
                <div className="absolute top-[-100px] left-0 w-full h-[200px] bg-cyan-900/10 blur-[100px] pointer-events-none" />

                <div className="max-w-4xl mx-auto px-4 relative z-20">
                    <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">
                        Let's Make It Move
                    </h2>

                    <div className="transform transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_0_100px_rgba(0,255,255,0.1)]">
                        <ContactForm />
                    </div>
                </div>
            </section>
        </main>
    );
}
