// The city is built before it gets here, so Cloudflare only has to pick it up from dist/.
import { cpSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
console.log('The city is ready in dist/.');
