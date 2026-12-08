import type { NextConfig } from "next";

if (!process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) {
  console.warn(
    "\n⚠  NEXT_PUBLIC_WHATSAPP_NUMBER is not set — WhatsApp buttons will fall back to email.\n" +
      "   Add it in Vercel → Settings → Environment Variables (digits only, e.g. 8801XXXXXXXXX), then redeploy.\n",
  );
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // three.js ships ESM that Next should transpile for the client bundle
  transpilePackages: ["three"],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
