import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { MAIN } from '../../projects';

/** The picture that comes with a shared link to a project. */
export const getStaticPaths = () => (__CITY_PREVIEW__ ? [] : MAIN.map(({ id }) => ({ params: { project: id } })));

export const GET: APIRoute = async ({ params }) => new Response(new Uint8Array(await sharp(`src/work/${params.project}-1.webp`).resize(1200, 630, { position: 'top' }).jpeg({ quality: 82 }).toBuffer()), { headers: { 'Content-Type': 'image/jpeg' } });
