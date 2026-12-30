import { existsSync } from 'node:fs';
import { getCollection } from 'astro:content';
import { TOLD } from './tower';

/**
 * The places visitors can go into. Every other one is a white model that says it is under construction,
 * and nothing written for it is on the site yet. To open a place, add its file name here.
 */
export const OPEN = ['home', 'airport', 'school', 'harbour', 'cinema', 'secret-lair', 'signal-tower', 'lab', 'shop', 'museum', 'newspaper', 'basketball-court', 'coffee-shop', 'station', 'offices', ...(TOLD ? ['clock-tower'] : [])];
export const isOpen = (id: string) => OPEN.includes(id);

export async function getPlaces() {
  return (await getCollection('places')).filter((p) => isOpen(p.id) || !p.data.nightOnly).sort((a, b) => a.data.order - b.data.order);
}

/** A model exported from Blender is picked up as soon as the file exists. */
export function modelFor(id: string) {
  return existsSync(`public/models/place_${id}.glb`) ? `/models/place_${id}.glb` : undefined;
}

