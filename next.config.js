module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const { version } = require('./package.json');

const nextConfig = {
  reactStrictMode: true,
  swcMinify: false,
  output: 'standalone',
  publicRuntimeConfig: {
   version,
 },
};


if (process.env.NODE_ENV === 'development') {
  const { setupDevBindings } = require('@cloudflare/next-on-pages/next-dev')
  setupDevBindings({
    bindings: {
      SERPBEAR_STATE: {
        type: 'kv',
        id: 'SERPBEAR_STATE'
      }
    }
  })
}
