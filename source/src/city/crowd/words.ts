import { STOPS } from '../../museum';
import type { Visitor } from './line';

/** What people are doing there, in a few words. Unknown names say nothing, so nothing odd can ever show up. */
const DOING: Record<string, string> = { 'harbour/tour': 'Under the sea', 'city/bus': 'Riding the bus', 'signal-tower/satellite': 'At the satellite' };

let places: Map<string, { name: string; rooms: { id: string; name: string }[] }> | null = null;
const placeOf = (id: string) => (places ??= new Map((JSON.parse(document.getElementById('city-data')!.textContent!) as { id: string; name: string; rooms: { id: string; name: string }[] }[]).map((p) => [p.id, p]))).get(id);

export function nameOf(at: string) {
  // The lair stays a secret
  if (at === 'secret-lair') return 'Unknown signal';
  if (at === 'front') return 'Front page';
  return placeOf(at)?.name ?? 'Above the city';
}
export function doing({ at, what }: Pick<Visitor, 'at' | 'what'>) {
  if (at === 'museum') return STOPS.find((s) => s.id === what)?.name ?? '';
  return DOING[`${at}/${what}`] ?? placeOf(at)?.rooms.find((r) => r.id === what)?.name ?? '';
}
export function ago(ms: number) {
  const minutes = Math.round(ms / 60_000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  const days = Math.round(hours / 24);
  return `${days} ${days === 1 ? 'day' : 'days'} ago`;
}
