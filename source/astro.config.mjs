import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

// CITY_PREVIEW=1 builds one self-contained page, for sharing a preview outside the real site.
const preview = process.env.CITY_PREVIEW === '1';

/**
 * The front page is two pages in one: the city, and the light page for phones and computers without a graphics card (Light.astro).
 * Whoever gets the light page shouldn't wait for the city's styles, so these only load for the city, or later, on the way into it.
 */
const frontPage = {
  name: 'front-page',
  hooks: {
    'astro:build:done'({ dir }) {
      const at = new URL('index.html', dir);
      let html = readFileSync(at, 'utf8');
      const end = html.indexOf('</head>');
      let head = html.slice(0, end);
      if (preview) {
        // One page holds all styles, so the light page only switches the city's off
        head = head.replaceAll('<style>', '<style data-city>') + `<script>if (document.documentElement.dataset.light) document.querySelectorAll('[data-city]').forEach((x) => (x.media = 'not all'));</script>`;
      } else {
        const links = head.match(/<link rel="stylesheet" href="[^"]+">/g) ?? [];
        if (!links.length) throw new Error('Could not find the styles of the city in the front page.');
        for (const link of links) head = head.replace(link, '');
        const all = links.join('');
        head += `<script>if (!document.documentElement.dataset.light) document.write('${all}');</script><noscript>${all}</noscript>`;
        // What the way into the city needs: its styles, and the code to fetch while someone reads the light page
        const folder = new URL('_astro/', dir);
        const main = readdirSync(folder).find((x) => /^main\.[^.]+\.js$/.test(x));
        if (!main) throw new Error('Could not find the code of the city.');
        const code = [main, ...[...readFileSync(new URL(main, folder), 'utf8').matchAll(/(?:from|import)\s*"\.\/([^"]+\.js)"/g)].map((x) => x[1])];
        const ways = { styles: links.map((x) => x.match(/href="([^"]+)"/)[1]), code: [...new Set(code)].map((x) => `/_astro/${x}`) };
        head += `<script type="application/json" id="to-city">${JSON.stringify(ways)}</script>`;
      }
      writeFileSync(at, head + html.slice(end));
    },
  },
};

export default defineConfig({
  site: 'https://sahanpramuditha.com',
  outDir: preview ? './dist-preview' : './dist',
  integrations: [frontPage],
  build: { inlineStylesheets: preview ? 'always' : 'auto' },
  vite: {
    define: { __CITY_PREVIEW__: JSON.stringify(preview) },
    build: { assetsInlineLimit: preview ? 100_000_000 : 4096, chunkSizeWarningLimit: 900 },
  },
});
