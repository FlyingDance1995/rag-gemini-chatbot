/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["pdf-parse", "mammoth"],
  experimental: {
    // Mặc định Next.js buffer tối đa 10MB cho request body của Route Handler.
    // File đúng 10MB bị truncate → formData() throw "Failed to parse body as FormData".
    // Đặt 110mb để cover 10 file × 10MB = 100MB tối đa.
    middlewareClientMaxBodySize: 110 * 1024 * 1024,
  },
};

export default nextConfig;
