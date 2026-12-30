import * as THREE from 'three';

export type TimeMode = 'evening' | 'live' | 'day' | 'night';

/** Sky, sun and ambient light for a few hours of the day. Anything between is blended. */
const keys = [
  { h: 0, sky: 0x15223c, fog: 0x15223c, sun: 0x9db4ea, sunPower: 1, fill: 0x7f93d0, fillPower: 1.05 },
  { h: 5, sky: 0x1f2d47, fog: 0x1f2d47, sun: 0x9fb4e0, sunPower: 1, fill: 0x8697cc, fillPower: 1.05 },
  { h: 6.5, sky: 0xd9b7a0, fog: 0xd9b7a0, sun: 0xffc793, sunPower: 2.4, fill: 0xd6cfd0, fillPower: 1.3 },
  { h: 9, sky: 0xc4d6de, fog: 0xc4d6de, sun: 0xfff3df, sunPower: 3.1, fill: 0xdfe9ee, fillPower: 1.7 },
  { h: 15.5, sky: 0xc4d6de, fog: 0xc4d6de, sun: 0xfff3df, sunPower: 3.1, fill: 0xdfe9ee, fillPower: 1.7 },
  { h: 17.9, sky: 0x8d8494, fog: 0x8d8494, sun: 0xffc08a, sunPower: 2.7, fill: 0xaebbd6, fillPower: 1.75 },
  { h: 18.5, sky: 0x474a5f, fog: 0x474a5f, sun: 0xffa877, sunPower: 1.5, fill: 0x8f9cbd, fillPower: 1.3 },
  { h: 19.2, sky: 0x1b2744, fog: 0x1b2744, sun: 0x9db4ea, sunPower: 1, fill: 0x8395d0, fillPower: 1.05 },
  { h: 24, sky: 0x15223c, fog: 0x15223c, sun: 0x9db4ea, sunPower: 1, fill: 0x7f93d0, fillPower: 1.05 },
];

const cityFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

export function cityTime(now = new Date()) {
  const text = cityFormat.format(now);
  const [h, m] = text.split(':').map(Number) as [number, number];
  return { text, hour: h + m / 60 };
}

export function hourFor(mode: TimeMode): number {
  if (mode === 'live') return cityTime().hour;
  return { evening: 18.05, day: 11, night: 21.5 }[mode];
}

export const isDark = (hour: number) => hour >= 18.5 || hour < 6;

export interface Light {
  sky: THREE.Color;
  sun: THREE.Color;
  sunPower: number;
  fill: THREE.Color;
  fillPower: number;
  sunAt: THREE.Vector3;
  /** 0 in daylight, 1 at night. */
  glow: number;
}

export function lightAt(hour: number): Light {
  const next = keys.findIndex((k) => k.h > hour);
  const b = keys[next === -1 ? keys.length - 1 : next]!;
  const a = keys[Math.max(0, (next === -1 ? keys.length : next) - 1)]!;
  const t = b.h === a.h ? 0 : (hour - a.h) / (b.h - a.h);
  const mix = (x: number, y: number) => new THREE.Color(x).lerp(new THREE.Color(y), t);
  const dark = isDark(hour);
  // The sun crosses from the hills (right) to the sea (left). At night the moon holds still.
  const day = THREE.MathUtils.clamp((hour - 6) / 12.5, 0, 1);
  const sunAt = dark
    ? new THREE.Vector3(-40, 80, 45)
    : new THREE.Vector3(Math.cos(day * Math.PI) * 90, 30 + Math.sin(day * Math.PI) * 70, 48);
  const evening = THREE.MathUtils.smoothstep(hour, 16.6, 18.2);
  const morning = 1 - THREE.MathUtils.smoothstep(hour, 5.6, 7);
  return { sky: mix(a.sky, b.sky), sun: mix(a.sun, b.sun), sunPower: THREE.MathUtils.lerp(a.sunPower, b.sunPower, t), fill: mix(a.fill, b.fill), fillPower: THREE.MathUtils.lerp(a.fillPower, b.fillPower, t), sunAt, glow: Math.max(evening, morning) };
}
