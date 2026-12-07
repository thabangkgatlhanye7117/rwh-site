/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Allow member photos served from your Supabase Storage bucket.
    remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }],
  },
}
export default nextConfig
