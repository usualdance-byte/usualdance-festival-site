import type { NextConfig } from "next";

// Mesma URL responde em Markdown quando o cliente pede Accept: text/markdown.
const wantsMarkdown = [{ type: "header" as const, key: "accept", value: ".*text/markdown.*" }];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: wantsMarkdown, destination: "/md" },
        { source: "/:path((?!_next|api|md)[^.]*)", has: wantsMarkdown, destination: "/md/:path" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
