import { readFileSync, readdirSync } from 'node:fs';
import type { APIRoute } from 'astro';

export const getStaticPaths = () => (__CITY_PREVIEW__ ? [] : readdirSync('src/work').filter((f) => /\.(webp|mp4)$/.test(f)).map((file) => ({ params: { file } })));
export const GET: APIRoute = ({ params }) => new Response(readFileSync(`src/work/${params.file}`), { headers: { 'Content-Type': params.file!.endsWith('mp4') ? 'video/mp4' : 'image/webp' } });
