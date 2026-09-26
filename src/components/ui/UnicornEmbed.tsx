"use client";

import { useEffect, useRef, useState } from "react";

interface UnicornEmbedProps {
    projectId: string;
    width?: number | string;
    height?: number | string;
    altText?: string;
    scale?: number;
    dpi?: number;
    fps?: number;
    lazyLoad?: boolean;
    className?: string;
}

export default function UnicornEmbed({
    projectId,
    width = "100%",
    height = "100%",
    altText = "Unicorn Studio Effect",
    scale,
    dpi,
    fps,
    lazyLoad = true,
    className,
}: UnicornEmbedProps) {
    const elementRef = useRef<HTMLDivElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // 1. Load the script if not present
        const scriptSrc = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.5.2/dist/unicornStudio.umd.js";
        let script = document.querySelector(`script[src="${scriptSrc}"]`) as HTMLScriptElement;

        if (!script) {
            script = document.createElement("script");
            script.src = scriptSrc;
            script.async = true;
            document.body.appendChild(script);
        }

        const init = () => {
            if (window.UnicornStudio && elementRef.current) {
                // Destroy existing scene on this element if any
                window.UnicornStudio.scenes?.find((s: any) => s.element === elementRef.current)?.destroy();

                window.UnicornStudio.addScene({
                    element: elementRef.current,
                    projectId: projectId,
                    scale: scale,
                    dpi: dpi,
                    fps: fps,
                    lazyLoad: lazyLoad,
                    altText: altText,
                }).then(() => {
                    setIsLoaded(true);
                });
            }
        };

        if (window.UnicornStudio) {
            init();
        } else {
            script.addEventListener("load", init);
            // Fallback polling
            const interval = setInterval(() => {
                if (window.UnicornStudio) {
                    clearInterval(interval);
                    init();
                }
            }, 100);
            return () => clearInterval(interval);
        }

        return () => {
            script.removeEventListener("load", init);
            if (window.UnicornStudio && elementRef.current) {
                window.UnicornStudio.scenes?.find((s: any) => s.element === elementRef.current)?.destroy();
            }
        };
    }, [projectId, scale, dpi, fps, lazyLoad, altText]);

    return (
        <div
            ref={elementRef}
            className={className}
            style={{ width, height }}
            data-us-project={projectId}
        />
    );
}

// Add type definition for window
declare global {
    interface Window {
        UnicornStudio: any;
    }
}
