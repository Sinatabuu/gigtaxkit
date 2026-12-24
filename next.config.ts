/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ensure static assets in /public are served as-is
  assetPrefix: '',
  
  // Optional: Add custom headers for XML
  async headers() {
    return [
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Content-Type', value: 'application/xml' },
          { key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=3600' }
        ]
      }
    ];
  }
};

export default nextConfig;