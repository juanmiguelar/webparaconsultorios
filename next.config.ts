import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;

// Enables local `next dev` to use Cloudflare bindings via Wrangler.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
