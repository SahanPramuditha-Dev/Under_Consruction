import { cpSync, copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');
const sourcePage = readFileSync(join(root, 'index.html'), 'utf8');
const publicConfigPattern = /globalThis\.__PUBLIC_CONFIG__ = \{\s*contactEndpoint: '\/api\/contact',\s*turnstileSiteKey: ''\s*\};/;
const contactEndpoint = process.env.PUBLIC_CONTACT_ENDPOINT ?? '/api/contact';
const turnstileSiteKey = process.env.PUBLIC_TURNSTILE_SITE_KEY ?? '';

if (
  (!contactEndpoint.startsWith('/') || contactEndpoint.startsWith('//')) &&
  !/^https?:\/\/[^/\s]+(?:\/[^\s]*)?$/i.test(contactEndpoint)
) {
  throw new Error('PUBLIC_CONTACT_ENDPOINT must be a relative path or an HTTP(S) URL.');
}
if (turnstileSiteKey && !/^[A-Za-z0-9_-]{20,128}$/.test(turnstileSiteKey)) {
  throw new Error('PUBLIC_TURNSTILE_SITE_KEY has an invalid format.');
}
if (!publicConfigPattern.test(sourcePage)) {
  throw new Error('The public contact configuration block was not found in the source page.');
}

const configuredPage = sourcePage.replace(
  publicConfigPattern,
  `globalThis.__PUBLIC_CONFIG__ = ${JSON.stringify({ contactEndpoint, turnstileSiteKey })};`
);

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
writeFileSync(join(output, 'index.html'), configuredPage);
copyFileSync(join(root, 'styles.css'), join(output, 'styles.css'));
copyFileSync(join(root, 'favicon.svg'), join(output, 'favicon.svg'));
copyFileSync(join(root, 'robots.txt'), join(output, 'robots.txt'));
copyFileSync(join(root, 'sitemap.xml'), join(output, 'sitemap.xml'));
copyFileSync(join(root, 'social-preview.svg'), join(output, 'social-preview.svg'));
mkdirSync(join(output, 'docs', 'screenshots'), { recursive: true });
copyFileSync(
  join(root, 'docs', 'screenshots', 'site-preview.webp'),
  join(output, 'docs', 'screenshots', 'site-preview.webp')
);
cpSync(join(root, 'src'), join(output, 'src'), { recursive: true });
console.log(`Static site built at ${output}`);
