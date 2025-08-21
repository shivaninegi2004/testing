/** @type {import('next').NextConfig} */
const nextConfig = {
  

  reactStrictMode: false, // Ensures React warnings are visible during development.
  swcMinify: true, // Enables SWC-based minification for faster builds.

  // Static file export settings
  output: "standalone", // Makes the build compatible with Docker or Nginx.

  // Images configuration for compatibility in Docker and EC2
  images: {
    domains: ["wticabs.com"], // Replace with your image host domains
    // Prevents Next.js from optimizing images (useful for Nginx handling).
  },

  // Custom server configuration (if applicable)
  experimental: {
    outputFileTracingRoot: process.cwd(), // Ensure tracing for server files.
  },

  webpack: (config) => {
    // Custom Webpack adjustments (if needed)
    return config;
  },
};

export default nextConfig;
