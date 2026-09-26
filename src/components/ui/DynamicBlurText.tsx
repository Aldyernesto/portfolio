"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface DynamicBlurTextProps {
    text: string;
    className?: string;
}

export const DynamicBlurText: React.FC<DynamicBlurTextProps> = ({ text, className }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLHeadingElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <h1
            ref={containerRef}
            className={`relative overflow-hidden cursor-default ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseMove={handleMouseMove}
        >
            {/* Base Text (Blurred by default or Clear?) 
          Let's go with: Clear by default. On Hover, the cursor acts as a "Blur Tool".
          OR: Blurred by default. Cursor acts as "Focus Tool".
          
          User said: "add dynamic blur ... when cursor highlighted".
          This implies: Highlighted -> Blur appears.
      */}

            {/* Layer 1: Clear Text (Visible by default) */}
            <span className="block relative z-10 mix-blend-difference text-white">
                {text}
            </span>

            {/* Layer 2: Blurred Text (Revealed on Hover at cursor pos?) 
          Actually, let's try a different approach.
          We split the text into characters.
          Each character calculates its distance to the cursor.
          If close, it blurs?
      */}
        </h1>
    );
};

// Let's rewrite with a simpler, more robust "Character Distance" approach.
export const DynamicBlurTextV2: React.FC<DynamicBlurTextProps> = ({ text, className }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [cursor, setCursor] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div
            ref={containerRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onMouseMove={handleMouseMove}
            className={`flex flex-wrap justify-center gap-[0.2em] cursor-pointer select-none ${className}`}
        >
            {text.split(" ").map((word, wordIndex) => (
                <div key={wordIndex} className="flex">
                    {word.split("").map((char, charIndex) => (
                        <Char
                            key={`${wordIndex}-${charIndex}`}
                            char={char}
                            cursor={cursor}
                            hovered={hovered}
                            containerRef={containerRef}
                        />
                    ))}
                    {/* Add space after word unless it's the last one */}
                    {wordIndex < text.split(" ").length - 1 && <span>&nbsp;</span>}
                </div>
            ))}
        </div>
    );
};

const Char = ({ char, cursor, hovered, containerRef }: any) => {
    const ref = useRef<HTMLSpanElement>(null);
    const [blur, setBlur] = useState(0);

    // We use a simple effect to update blur based on distance
    // In a real heavy app, we might use requestAnimationFrame, but for a headline this is fine.
    React.useEffect(() => {
        if (!hovered || !ref.current) {
            setBlur(0);
            return;
        }

        const rect = ref.current.getBoundingClientRect();
        const containerRect = containerRef.current?.getBoundingClientRect();

        if (!containerRect) return;

        // Center of the character relative to container
        const charX = (rect.left - containerRect.left) + rect.width / 2;
        const charY = (rect.top - containerRect.top) + rect.height / 2;

        const dist = Math.sqrt(Math.pow(charX - cursor.x, 2) + Math.pow(charY - cursor.y, 2));

        // Max blur at distance 0, 0 blur at distance 150
        const maxDist = 150;
        const maxBlur = 10; // px

        if (dist < maxDist) {
            const blurAmount = (1 - dist / maxDist) * maxBlur;
            setBlur(blurAmount);
        } else {
            setBlur(0);
        }

    }, [cursor, hovered]);

    return (
        <motion.span
            ref={ref}
            animate={{ filter: `blur(${blur}px)` }}
            transition={{ type: "tween", ease: "linear", duration: 0.1 }}
            className="inline-block"
        >
            {char}
        </motion.span>
    );
};

export default DynamicBlurTextV2;
