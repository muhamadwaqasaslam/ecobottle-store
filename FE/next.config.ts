import type { NextConfig } from "next";

// Get the API URL from environment variable
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Parse API URL only if it exists
let apiUrlObj: URL | null = null;
if (apiUrl) {
  try {
    apiUrlObj = new URL(apiUrl);
  } catch (error) {
    console.warn("Invalid NEXT_PUBLIC_API_URL:", apiUrl);
  }
}

const nextConfig: NextConfig = {
  images: {
    ...(apiUrlObj && {
      remotePatterns: [
        {
          protocol: apiUrlObj.protocol.replace(":", "") as "http" | "https",
          hostname: apiUrlObj.hostname,
          ...(apiUrlObj.port && { port: apiUrlObj.port }),
          pathname: "/uploads/**",
        },
      ],
    }),
    unoptimized: true,
  },
};

export default nextConfig;
