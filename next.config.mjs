/** @type {import('next').NextConfig} */
const nextConfig = {
    // Deployed on the VM via `next start` (PM2) behind an Apache reverse proxy.
    // Pre-existing cosmetic lint rules (jsx text nodes, unescaped entities)
    // should not block production builds.
    eslint: {
        ignoreDuringBuilds: true,
    },
};

export default nextConfig;
