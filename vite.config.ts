import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Inject preload tags for hashed critical LCP hero WebP and WOFF2 fonts at build time.
      {
        name: 'preload-critical-assets',
        apply: 'build',
        transformIndexHtml(html, ctx) {
          if (!ctx.bundle) return html;
          const tags: Array<{
            tag: string;
            attrs: Record<string, string | boolean>;
            injectTo: 'head';
          }> = [];

          let hero640Path = '';
          let hero1152Path = '';

          for (const [fileName, chunk] of Object.entries(ctx.bundle)) {
            if (chunk.type !== 'asset') continue;
            if (fileName.includes('hero-640') && fileName.endsWith('.webp')) {
              hero640Path = `/${fileName}`;
            } else if (fileName.includes('hero-1152') && fileName.endsWith('.webp')) {
              hero1152Path = `/${fileName}`;
            } else if (
              (fileName.includes('plus-jakarta-sans-latin') || fileName.includes('dm-sans-latin')) &&
              fileName.endsWith('.woff2')
            ) {
              tags.push({
                tag: 'link',
                attrs: {
                  rel: 'preload',
                  as: 'font',
                  type: 'font/woff2',
                  href: `/${fileName}`,
                  crossorigin: true,
                },
                injectTo: 'head',
              });
            }
          }

          if (hero640Path && hero1152Path) {
            tags.push({
              tag: 'link',
              attrs: {
                rel: 'preload',
                as: 'image',
                type: 'image/webp',
                href: hero1152Path,
                imagesrcset: `${hero640Path} 640w, ${hero1152Path} 1152w`,
                imagesizes: '(max-width: 1200px) calc(100vw - 48px), 1152px',
                fetchpriority: 'high',
              },
              injectTo: 'head',
            });
          }

          return { html, tags };
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
