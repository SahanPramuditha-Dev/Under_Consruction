import type { APIRoute } from 'astro';
import sharp from 'sharp';

/** The picture that comes with a shared link to the About page: the mountain photo with its quote. */
export const GET: APIRoute = async () => new Response(new Uint8Array(await sharp('src/photos/poster.jpg').extract({ left: 0, top: 90, width: 1254, height: 658 }).resize(1200, 630).jpeg({ quality: 84 }).toBuffer()), { headers: { 'Content-Type': 'image/jpeg' } });
