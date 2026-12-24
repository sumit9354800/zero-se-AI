/** @type {import('next').NextConfig} */
const config = {
  poweredByHeader: false,
  devIndicators: false,      // dev badge Saathi ke button ko dhak deta tha; errors phir bhi dikhte hain
  async headers() {
    return [
      { source: '/:path*', headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
      ] },
      { source: '/skulpt/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] }
    ];
  }
};
export default config;
