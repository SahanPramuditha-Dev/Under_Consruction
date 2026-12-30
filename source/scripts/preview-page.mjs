// Turns dist-preview/ into one self-contained page: dist-preview/city.html
// Usage: npm run preview-page
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';

execFileSync(process.execPath, [join('node_modules', 'astro', 'bin', 'astro.mjs'), 'build'], { stdio: 'inherit', env: { ...process.env, CITY_PREVIEW: '1' } });

const page = readFileSync('dist-preview/index.html', 'utf8');
const tag = page.match(/<script type="module" src="\/(_astro\/[^"]+)"><\/script>/);
if (!tag) throw new Error('Could not find the city script in the built page.');
const bundle = await build({ entryPoints: [join('dist-preview', tag[1])], bundle: true, format: 'esm', minify: true, write: false });
const code = bundle.outputFiles[0].text.replaceAll('</script', '<\\/script');
const about = '<meta name="claude:search" content="An interactive 3D city seen from above, with a home, a school, a harbour, a cinema and a lab. Click a building to fly to it and go in; in the lab every project is a machine that starts when clicked. It has evening, day and night light, a place search and a quick route to projects and contact. Also known as a personal website preview or 3D portfolio.">';
writeFileSync('dist-preview/city.html', page.replace(tag[0], () => '').replace('</title>', () => `</title>${about}`).replace('</body>', () => `<script type="module">${code}</script></body>`));
console.log('Wrote dist-preview/city.html');
