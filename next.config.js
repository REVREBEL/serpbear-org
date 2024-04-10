module.exports = nextConfig;

/** const { version } = require('./package.json');  */

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: false,
  output: 'standalone',
  publicRuntimeConfig: {
   version,
 },
};

module.exports = nextConfig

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
