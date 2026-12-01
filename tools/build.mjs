import { cpSync, copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
copyFileSync(join(root, 'under contruction.html'), join(output, 'index.html'));
copyFileSync(join(root, 'styles.css'), join(output, 'styles.css'));
copyFileSync(join(root, 'favicon.svg'), join(output, 'favicon.svg'));
copyFileSync(join(root, 'robots.txt'), join(output, 'robots.txt'));
copyFileSync(join(root, 'sitemap.xml'), join(output, 'sitemap.xml'));
copyFileSync(join(root, 'social-preview.svg'), join(output, 'social-preview.svg'));
cpSync(join(root, 'src'), join(output, 'src'), { recursive: true });
console.log(`Static site built at ${output}`);
