import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // pin the workspace root — a stray package-lock.json in the user home dir
  // otherwise makes Turbopack resolve modules from the wrong directory
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
