"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFilm,
    faCube,
    faLayerGroup,
    faEnvelope,
    faArrowRight,
    faBars,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { label: "See the work", href: "#work", icon: faFilm },
        { label: "Services", href: "#capabilities", icon: faCube },
        { label: "How I work", href: "#process", icon: faLayerGroup },
        { label: "Let's talk", href: "#contact", icon: faEnvelope },
    ];

    return (
        <>
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 md:py-5 pointer-events-none"
            >
                <nav
                    className={`pointer-events-auto flex items-center justify-between gap-4 md:gap-8 px-4 md:px-6 py-2.5 rounded-full transition-all duration-500 specular-highlight ${
                        scrolled
                            ? "bg-[#0c0c10]/80 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.6)] scale-[0.98]"
                            : "bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
                    }`}
                >
                    {/* Brand / Monogram */}
                    <a href="#" className="flex items-center gap-3 group cursor-pointer py-1">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20 ring-1 ring-white/10 group-hover:scale-105 transition-all duration-300">
                            <Image
                                src="/images/hero_avatar.png"
                                alt="Aldyernesto"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="flex flex-col text-left">
                            <span className="font-semibold text-xs tracking-wider text-white group-hover:text-neutral-200 transition-colors uppercase">
                                Aldyernesto
                            </span>
                            <span className="text-[10px] text-neutral-400 font-normal tracking-wide">
                                Product films &amp; motion
                            </span>
                        </div>
                    </a>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-1 p-1 bg-white/[0.03] rounded-full border border-white/5">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
                            >
                                <FontAwesomeIcon icon={item.icon} className="text-[11px] text-neutral-400" />
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Action Button */}
                    <div className="flex items-center gap-2">
                        <a
                            href="#contact"
                            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-neutral-900 bg-white hover:bg-neutral-200 shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all duration-300 group"
                        >
                            <span>Let&apos;s talk</span>
                            <FontAwesomeIcon
                                icon={faArrowRight}
                                className="text-[10px] group-hover:translate-x-0.5 transition-transform duration-200"
                            />
                        </a>

                        {/* Mobile Toggle Button */}
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                            aria-label="Toggle navigation menu"
                        >
                            <FontAwesomeIcon icon={mobileOpen ? faXmark : faBars} className="text-sm" />
                        </button>
                    </div>
                </nav>
            </motion.header>

            {/* Mobile Drawer (Apple Frosted Sheet) */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="fixed inset-x-4 top-20 z-40 md:hidden p-6 rounded-3xl bg-[#0e0e12]/95 backdrop-blur-2xl border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
                    >
                        <div className="flex flex-col gap-3">
                            {navItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] text-sm font-medium text-neutral-200 hover:text-white transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-neutral-400">
                                            <FontAwesomeIcon icon={item.icon} className="text-xs" />
                                        </div>
                                        <span>{item.label}</span>
                                    </div>
                                    <FontAwesomeIcon icon={faArrowRight} className="text-xs text-neutral-500" />
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={() => setMobileOpen(false)}
                                className="mt-2 flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-white text-neutral-950 font-semibold text-sm hover:bg-neutral-200 transition-colors"
                            >
                                <span>Tell me about your project</span>
                                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
