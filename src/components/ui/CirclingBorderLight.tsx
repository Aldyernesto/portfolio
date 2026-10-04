"use client";

import React from "react";

interface CirclingBorderLightProps {
    duration?: number;
    color?: string;
    className?: string;
}

export const CirclingBorderLight: React.FC<CirclingBorderLightProps> = ({
    duration = 7,
    color = "rgba(255, 255, 255, 0.95)",
    className = "",
}) => {
    return (
        <div className={`circling-border-mask z-20 ${className}`}>
            <div
                style={{
                    animationDuration: `${duration}s`,
                    background: `conic-gradient(from 0deg, transparent 0 270deg, rgba(255,255,255,0.15) 310deg, ${color} 360deg)`,
                }}
                className="absolute inset-[-250%] animate-border-rotate opacity-70 group-hover:opacity-100 transition-opacity duration-300"
            />
        </div>
    );
};

export default CirclingBorderLight;
