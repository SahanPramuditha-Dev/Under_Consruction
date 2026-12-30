import type { APIRoute } from 'astro';
import { photoFiles, smaller } from '../../photos';
import { PORTRAITS } from '../../portraits';

export function getStaticPaths() {
  if (__CITY_PREVIEW__) return [];
  const files = photoFiles();
  return [...files, ...PORTRAITS.map((p) => [p.id, files.get(p.file)!] as const)].map(([name, file]) => ({ params: { name }, props: { file } }));
}

export const GET: APIRoute = async ({ props }) => new Response(new Uint8Array(await smaller(props.file as string)), { headers: { 'Content-Type': 'image/webp' } });
