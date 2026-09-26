"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-black/50 backdrop-blur-md border-b border-white/10 py-4"
                : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/10 group-hover:border-cyan-500/50 transition-colors duration-300">
                        <Image
                            src="/images/hero_avatar.png"
                            alt="Aldyernesto"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                    <span className="font-bold text-white tracking-widest text-sm group-hover:text-cyan-400 transition-colors">
                        ALDYERNESTO
                    </span>
                </a>

                {/* Links */}
                <div className="hidden md:flex items-center gap-8">
                    {["WORK", "SOLUTIONS", "CONTACT"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="relative text-sm font-medium text-white/70 hover:text-white transition-colors group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyan-500 group-hover:w-full transition-all duration-300" />
                            <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-cyan-500/50 blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <a href="#contact" className="hidden md:flex items-center gap-2 px-6 py-2 rounded-full border border-white/20 bg-white/5 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 group relative overflow-hidden">
                    <span className="text-xs font-bold tracking-widest text-white group-hover:text-cyan-300 transition-colors">
                        CONNECT
                    </span>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                </a>

                {/* Mobile Menu Button (Simple Placeholder) */}
                <button className="md:hidden text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                    </svg>
                </button>
            </div>
        </motion.nav>
    );
};
