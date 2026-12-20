import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['tabulax'],
  reactStrictMode: true,
  ...(process.env.TABULAX_STANDALONE === '1' && {
    output: 'standalone',
    outputFileTracingRoot: fileURLToPath(new URL('../../', import.meta.url)),
  }),
};

export default nextConfig;
