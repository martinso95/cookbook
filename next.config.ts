import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages are static by default; anything slow or personal is streamed in.
  cacheComponents: true,
  partialPrefetching: true,

  // React Compiler: avoids most unnecessary re-renders, so useMemo and
  // useCallback are rarely needed.
  reactCompiler: true,

  // Stops Next.js from telling AI tools to start upgrades on their own.
  experimental: { agentUpgrade: false },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
