import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";

config.autoAddCss = false;

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://aldyernesto.my.id"),
    title: "Aldi Noorzaman — AI Product Engineer & 3D Motion Designer",
    description:
        "I'm Aldi. I design and ship software products end-to-end with AI-assisted development: Saji, ReplyKU, HaramainKU MAM, and RisetKU. I also make 3D product films in Blender.",
    openGraph: {
        type: "website",
        url: "https://aldyernesto.my.id/",
        siteName: "Aldyernesto",
        title: "Aldi Noorzaman — AI Product Engineer",
        description: "Four software products built and shipped end-to-end, plus 3D product films made in Blender.",
        images: [{ url: "/images/share-home-v2.jpg", width: 1200, height: 630, alt: "Aldyernesto portfolio — 3D phone render by Aldi" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Aldi Noorzaman — AI Product Engineer",
        description: "Four software products built and shipped end-to-end, plus 3D product films made in Blender.",
        images: ["/images/share-home-v2.jpg"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark scroll-smooth selection:bg-neutral-800 selection:text-white">
            <body className={`${inter.className} bg-[#060608] text-neutral-100 antialiased overflow-x-clip`}>
                {children}
            </body>
        </html>
    );
}
