/** @type {import('next').NextConfig} */
const nextConfig = {
    turbopack: {
    root: './' // relative path to your project root
  },
  async headers() {
    return [
      {
        source: '/downloads/booktalk-version.json',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
    ];
  },
};

export default nextConfig;
