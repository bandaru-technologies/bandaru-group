// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;

// next.config.ts
// import { NextConfig } from 'next';
// import createNextIntlPlugin from 'next-intl/plugin';
// import path from 'path';

// Explicitly register the path to bypass Next.js 16 automatching bugs
// const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

// we need to do this long route as this is a mapped drive
// const requestConfigPath = path.resolve(process.cwd(), './i18n/request.ts');
// const withNextIntl = createNextIntlPlugin(requestConfigPath);

// const nextConfig: NextConfig = {
//   /* config options here */
//   reactCompiler: true,
//   // If you are using Turbopack, keep this empty block to bridge the hooks
//   experimental: {
//     turbo: {}
//   }
// };

// export default withNextIntl(nextConfig);

// V3
// next.config.ts
// import { NextConfig } from 'next';
// import createNextIntlPlugin from 'next-intl/plugin';

// // Leave the execution wrapper completely empty to comply with Turbopack relative-path limits
// const withNextIntl = createNextIntlPlugin();

// const nextConfig: NextConfig = {
//   reactCompiler: true,
//   experimental: {
//     turbo: {
//       resolveAlias: {
//         // Manually bind the lookups directly to your request file path
//         'next-intl/config': './i18n/request.ts',
//       },
//     },
//   },
// };

// export default withNextIntl(nextConfig);
