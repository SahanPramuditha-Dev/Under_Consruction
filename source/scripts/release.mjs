// Copies the built site, the Worker and its settings from source/ to where Cloudflare picks them up, one folder up.
// Usage: npm run release. It builds first. It does not commit or push anything.
import { cpSync, existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repo = resolve(here, '..');
for (const needed of ['build.mjs', 'site', 'worker', 'wrangler.jsonc', '.git']) {
  if (!existsSync(join(repo, needed))) throw new Error(`This only works inside the repository: ${join(repo, needed)} is missing.`);
}
if (!existsSync(join(here, 'dist', 'index.html'))) throw new Error('There is no finished build in dist/.');

const files = readdirSync(join(here, 'dist'), { recursive: true }).filter((f) => statSync(join(here, 'dist', f)).isFile());
const tooBig = files.filter((f) => statSync(join(here, 'dist', f)).size > 25 * 1024 * 1024);
if (tooBig.length) throw new Error(`Cloudflare takes files up to 25 MB. Too big: ${tooBig.join(', ')}`);

for (const [from, to] of [['dist', 'site'], ['worker', 'worker']]) {
  rmSync(join(repo, to), { recursive: true, force: true });
  cpSync(join(here, from), join(repo, to), { recursive: true });
}
cpSync(join(here, 'wrangler.jsonc'), join(repo, 'wrangler.jsonc'));
// The folder for Blender models only goes along once there is a model in it
if (!readdirSync(join(repo, 'site', 'models')).some((f) => f.endsWith('.glb'))) rmSync(join(repo, 'site', 'models'), { recursive: true });
console.log('site/, worker/ and wrangler.jsonc are up to date. Look at "git status" before you commit.');
