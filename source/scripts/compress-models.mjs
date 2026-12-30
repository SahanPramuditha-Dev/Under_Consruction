// Shrinks every model in models-src/ and writes it to public/models/, ready for the site.
// Usage: export place_school.glb from Blender into models-src/, then run: npm run models
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const from = 'models-src';
const to = 'public/models';
if (!existsSync(from)) mkdirSync(from);
mkdirSync(to, { recursive: true });
const files = readdirSync(from).filter((f) => f.endsWith('.glb'));
if (!files.length) console.log(`No .glb files in ${from}/ yet.`);

const cli = join('node_modules', '@gltf-transform', 'cli', 'bin', 'cli.js');
for (const file of files) {
  const input = join(from, file);
  const output = join(to, file);
  execFileSync(process.execPath, [cli, 'optimize', input, output, '--compress', 'meshopt', '--texture-compress', 'webp', '--texture-size', '1024'], { stdio: ['ignore', 'ignore', 'inherit'] });
  const kb = (p) => Math.round(statSync(p).size / 1024);
  console.log(`${file}: ${kb(input)} KB to ${kb(output)} KB`);
}
