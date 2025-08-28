/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
    dest: 'public',
    register: true,
    skipWaiting: true,
    buildExcludes: [/middleware-manifest.json$/], // Evita erros de build
    
  });
  
  module.exports = withPWA({
    reactStrictMode: true,
    experimental: {
      turbo: {},
    },
  });
