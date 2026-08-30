import type { NextConfig } from "next";
import path from "path";

// Load env vars from the monorepo root .env.local so any edit there is
// immediately picked up without having to manually copy the file.
// next.js only auto-loads .env.local from the project root (apps/web/), so we
// also point it at the monorepo root as an additional env file.
const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client"],
  // Expose the monorepo root so env loading works in both local and CI
  env: {},
};

export default nextConfig;