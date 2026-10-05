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
    title: "Aldyernesto — 3D Product Videos & Motion Design",
    description:
        "I'm Aldi. I make 3D product videos, card animations, and short brand films in Blender. Explore the work and tell me about your project.",
    openGraph: {
        type: "website",
        url: "https://aldyernesto.my.id/",
        siteName: "Aldyernesto",
        title: "Aldyernesto — Products in Motion",
        description: "3D product films, card animation, and brand motion by Aldi.",
        images: [{ url: "/images/share-home-v2.jpg", width: 1200, height: 630, alt: "Aldyernesto product motion portfolio — 3D phone reveal" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Aldyernesto — Products in Motion",
        description: "3D product films, card animation, and brand motion by Aldi.",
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
