import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTerminal,
    faArrowUpRightFromSquare,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";

interface Product {
    id: string;
    name: string;
    kind: string;
    url: string;
    image: string;
    accent: string;
    problem: string;
    built: string[];
    stack: string[];
}

const PRODUCTS: Product[] = [
    {
        id: "01",
        name: "Saji",
        kind: "Social media scheduling",
        url: "saji.haramaintour.com",
        image: "/images/products/saji.webp",
        accent: "#F26B3A",
        problem:
            "Posting the same content to six platforms meant six uploads and six captions, every single time.",
        built: [
            "One calendar that publishes natively to Facebook, Instagram, YouTube, TikTok, Threads, and LinkedIn through their official APIs.",
            "Per-platform captions and a preview before anything goes live, then one page to compare views and engagement.",
            "Runs in the browser and as a Tauri desktop app. There is a free plan, and upgrades are paid with QRIS.",
        ],
        stack: ["Tauri", "React", "TypeScript", "Rust · Axum", "SQLite + MariaDB"],
    },
    {
        id: "02",
        name: "ReplyKU",
        kind: "AI customer service",
        url: "replyku.haramainku.co.id",
        image: "/images/products/replyku.webp",
        accent: "#E0B11E",
        problem:
            "Customer chats arrive on WhatsApp, Messenger, and Instagram at all hours, and a slow reply often means a lost customer.",
        built: [
            "An inbox where AI answers the routine questions, keeps the context of the conversation, and hands over to a person when a human is needed.",
            "A Rust webhook gateway that verifies every incoming payload with HMAC before it enters the system.",
            "Multi-tenant from day one: each business's data stays isolated, and events move through NATS JetStream.",
        ],
        stack: ["Rust · Axum", "NATS JetStream", "LLM routing", "Docker", "Cloudflare Tunnel"],
    },
    {
        id: "03",
        name: "HaramainKU MAM",
        kind: "Media library for field crews",
        url: "mam.haramaintour.com",
        image: "/images/products/mam.webp",
        accent: "#EFD93A",
        problem:
            "Crews film Hajj and Umrah in Saudi Arabia and need to get large footage files back to the team in Indonesia quickly.",
        built: [
            "A web app and a Flutter app for Android and iOS to upload, find, and share clips with the team and partners.",
            "Uploads adapt to the connection: direct chunked uploads from Indonesia, routed through Cloudflare R2 when latency from Saudi Arabia is high.",
            "Moved storage to a NAS over NFS, which took write speed from 30 to 104 MB/s. Live upload progress over WebSocket, Google Sign-In, and QR login.",
        ],
        stack: ["Next.js", "Flutter", "Node.js · GraphQL", "PostgreSQL", "Cloudflare R2"],
    },
    {
        id: "04",
        name: "RisetKU",
        kind: "AI content research",
        url: "risetku.haramainku.co.id",
        image: "/images/products/risetku.webp",
        accent: "#2E8BEA",
        problem:
            "Finding content ideas that perform, and checking that every Qur'an verse or hadith quoted in them is correct, took hours of manual scrolling.",
        built: [
            "Scheduled research runs that collect Instagram and TikTok posts, transcribe videos, read carousel text, and score what fits the brand.",
            "A citation check that verifies verses and hadith against a reference dataset before an idea moves forward.",
            "Production-ready content briefs on the web and as .docx files, with a spending limit on every run.",
        ],
        stack: ["Rust · Axum", "PostgreSQL", "LLM agents", "Apify", "OCR + transcription"],
    },
];

const PRINCIPLES = [
    {
        step: "01",
        title: "Start with the problem",
        body: "I write the spec and the data contracts before any code, so everyone agrees on what the product should do.",
    },
    {
        step: "02",
        title: "Design the system",
        body: "Boundaries, data, and failure cases get decided up front. That's what keeps a product working after launch.",
    },
    {
        step: "03",
        title: "Build with AI agents",
        body: "Claude Code and other coding agents write most of the code. I direct the work, review every change, and test it against the real thing.",
    },
    {
        step: "04",
        title: "Run it in production",
        body: "Deploys, monitoring, and fixes after launch are part of the job, not someone else's problem.",
    },
];

function ProductRow({ product, flip }: { product: Product; flip: boolean }) {
    return (
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Screenshot in a quiet browser frame */}
            <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0c0c10] shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
                    <div className="flex items-center gap-2 h-9 px-4 border-b border-white/[0.08] bg-[#111116]">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="ml-3 flex-1 truncate rounded-md bg-white/[0.04] px-3 py-1 text-[11px] font-mono text-neutral-400">
                            https://{product.url}
                        </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full">
                        <Image
                            src={product.image}
                            alt={`${product.name} — the live ${product.kind.toLowerCase()} app at ${product.url}`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-cover object-top"
                        />
                    </div>
                </div>
            </div>

            {/* Story */}
            <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3 mb-4 text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    <span>{product.id} / {String(PRODUCTS.length).padStart(2, "0")}</span>
                    <span className="h-px w-6 bg-white/15" />
                    <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: product.accent }} />
                        {product.kind}
                    </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-white mb-4">
                    {product.name}
                </h3>

                <p className="text-base text-neutral-300 leading-relaxed mb-6">
                    {product.problem}
                </p>

                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-3">
                    What I built
                </span>
                <ul className="space-y-3 mb-7">
                    {product.built.map((line) => (
                        <li key={line} className="flex gap-3 text-sm text-neutral-400 leading-relaxed">
                            <FontAwesomeIcon icon={faCheck} className="mt-1 text-[10px] text-emerald-400/80 shrink-0" />
                            <span>{line}</span>
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-7">
                    {product.stack.map((s) => (
                        <span
                            key={s}
                            className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-[11px] font-mono text-neutral-300"
                        >
                            {s}
                        </span>
                    ))}
                </div>

                <a
                    href={`https://${product.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-white/25 underline-offset-[6px] hover:decoration-white transition-colors"
                >
                    Open {product.name}
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[11px] text-neutral-400" />
                </a>
            </div>
        </article>
    );
}

export default function Products() {
    return (
        <section className="relative w-full pt-32 pb-28 px-6 md:px-12 bg-[#060608] scroll-mt-20 border-b border-white/[0.06]" id="products">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-white/[0.015] blur-[160px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="max-w-4xl mb-20">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-300 mb-4 specular-highlight">
                        <FontAwesomeIcon icon={faTerminal} className="text-[10px] text-neutral-400" />
                        <span className="uppercase tracking-[0.2em] font-medium text-[11px]">Software I&apos;ve shipped</span>
                    </div>
                    <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white mb-6 text-balance">
                        Four products, <span className="text-titanium">live and in use.</span>
                    </h2>
                    <p className="max-w-2xl text-neutral-400 text-base md:text-lg leading-relaxed">
                        I build these for HaramainKU, a Hajj and Umrah travel group, from the first spec to production. Each one started as a problem the team ran into every day.
                    </p>
                </div>

                <div className="space-y-28">
                    {PRODUCTS.map((p, i) => (
                        <ProductRow key={p.id} product={p} flip={i % 2 === 1} />
                    ))}
                </div>

                {/* How I build */}
                <div className="mt-32 pt-12 border-t border-white/[0.08]">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                        <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
                            How I build
                        </h3>
                        <p className="text-sm text-neutral-400 max-w-md">
                            AI writes a lot of the code. The decisions, the reviews, and the responsibility for it running are mine.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden border border-white/10 bg-white/10">
                        {PRINCIPLES.map((item) => (
                            <div key={item.step} className="bg-[#08080b] p-7">
                                <span className="font-mono text-xs text-neutral-500 block mb-5">{item.step}</span>
                                <h4 className="text-lg font-semibold text-white tracking-tight mb-2">{item.title}</h4>
                                <p className="text-sm text-neutral-400 leading-relaxed">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
