"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowUp,
    faClock,
    faBoxOpen,
} from "@fortawesome/free-solid-svg-icons";
import {
    faInstagram,
    faXTwitter,
    faLinkedinIn,
    faGithub,
    faYoutube,
    faBehance,
} from "@fortawesome/free-brands-svg-icons";

export const Footer = () => {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const options: Intl.DateTimeFormatOptions = {
                timeZone: "Asia/Jakarta",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
            };
            setTime(new Intl.DateTimeFormat("en-GB", options).format(now));
        };
        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const socials = [
        { label: "Instagram — @aldyernesto", href: "https://www.instagram.com/aldyernesto", icon: faInstagram },
        { label: "X — @AldyErnesto", href: "https://x.com/AldyErnesto", icon: faXTwitter },
        { label: "LinkedIn — Aldi Noorzaman", href: "https://www.linkedin.com/in/aldi-noorzaman-027945193", icon: faLinkedinIn },
        { label: "YouTube — Aldyernesto", href: "https://www.youtube.com/@aldinurjaman5632", icon: faYoutube },
        { label: "GitHub — Aldyernesto", href: "https://github.com/Aldyernesto", icon: faGithub },
        { label: "Behance — aldinoorzaman28", href: "https://www.behance.net/aldinoorzaman28", icon: faBehance },
        { label: "Packaging of the World — Aldyernesto", href: "https://packagingoftheworld.com/members/aldyernesto", icon: faBoxOpen },
    ];

    return (
        <footer className="w-full bg-[#040406] border-t border-white/[0.08] text-neutral-400 py-16 px-6 md:px-12 relative overflow-hidden">
            {/* Top Hairline Highlight */}
            <div className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col gap-12">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/[0.06]">
                    <div className="flex items-center gap-4">
                        <div className="relative w-10 h-10 rounded-2xl overflow-hidden border border-white/15">
                            <Image
                                src="/images/hero_avatar.png"
                                alt="Aldyernesto"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <span className="font-semibold text-white tracking-wider text-sm uppercase block">
                                ALDYERNESTO
                            </span>
                            <span className="text-xs text-neutral-400">
                                Motion designer · Product videos & animation
                            </span>
                        </div>
                    </div>

                    {/* Social Media Glass Chips */}
                    <nav aria-label="Social media and portfolio profiles" className="flex flex-wrap items-center gap-2">
                        {socials.map((s) => (
                            <a
                                key={s.href}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 rounded-full bg-white/[0.03] border border-white/15 hover:border-white/40 hover:bg-white/[0.08] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                aria-label={s.label}
                                title={s.label}
                            >
                                <FontAwesomeIcon icon={s.icon} className="text-base" />
                            </a>
                        ))}
                    </nav>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-400">
                    <div className="flex flex-wrap items-center gap-6">
                        <span>© {new Date().getFullYear()} Aldyernesto. All rights reserved.</span>
                        <span className="hidden sm:inline text-neutral-700">|</span>
                        <div className="flex items-center gap-2">
                            <FontAwesomeIcon icon={faClock} className="text-[10px] text-neutral-500" />
                            <span>Based in Indonesia / WIB:</span>
                            <span className="font-mono text-neutral-300">{time || "--:--:--"}</span>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-white/20 text-neutral-300 hover:text-white transition-colors"
                    >
                        <span>Back to top</span>
                        <FontAwesomeIcon icon={faArrowUp} className="text-[10px]" />
                    </button>
                </div>
            </div>
        </footer>
    );
};
