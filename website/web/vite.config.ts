import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess(),
      // kit 3 removed the implicit $lib alias; keep the existing imports working.
      alias: { $lib: 'src/lib' },
      // SPA mode: prerender the shell, serve everything else client-side.
      // The Go server embeds `build/` and falls back to index.html for unknown routes.
      adapter: adapter({
        fallback: 'index.html',
        precompress: false,
        strict: false,
      }),
    }),
  ],
  server: {
    proxy: {
      // During `vite dev`, forward API calls to the running Go backend.
      '/api': 'http://localhost:3000',
    },
  },
});
