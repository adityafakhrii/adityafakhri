/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "mustopa28121992.github.io" },
      { protocol: "https", hostname: "landing-page-dicoding.vercel.app" },
      { protocol: "https", hostname: "events.wordpress.org" },
      { protocol: "https", hostname: "www.gamelab.id" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "apiku-v1.duniacoding.id" },
      { protocol: "https", hostname: "itbox.id" },
      { protocol: "https", hostname: "www.algobash.com" },
      { protocol: "https", hostname: "merdekasiber.com" },
      { protocol: "https", hostname: "kmjodkwdcxenijqgxnhh.supabase.co" },
      { protocol: "https", hostname: "ltdwpaciulpophywcuam.supabase.co" },
      { protocol: "https", hostname: "prog-8.com" },
      { protocol: "https", hostname: "www.staditek.id" },
      { protocol: "https", hostname: "codingstudio.id" },
      { protocol: "https", hostname: "static.tiptip.id" },
      { protocol: "https", hostname: "cdn-web-2.ruangguru.com" },
      { protocol: "https", hostname: "www.gambaryuk.com" },
    ],
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "date-fns",
      "@radix-ui/react-avatar",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-popover",
      "@radix-ui/react-select",
      "@radix-ui/react-separator",
      "@radix-ui/react-slot",
      "@radix-ui/react-tooltip",
      "@radix-ui/react-toast",
    ],
  },
  async redirects() {
    return [
      {
        source: "/blog/roadmap-belajar-coding-2026",
        destination: "/blog/roadmap-belajar-coding-2027",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      // ── Security Headers (all routes) ──────────────────────
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
      // ── Caching Headers ────────────────────────────────────
      {
        source: "/_next/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:all*(css|js)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:all*(png|jpg|jpeg|gif|svg|webp|avif|ico)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ]
  },
}

export default nextConfig
