/** Someone else who takes over the city's picture for a while, such as the satellite or the Nightjar: `City.watch` lends them the city. */
export interface Guest {
  /** Whether the city has to keep moving, also for people who want no movement. */
  readonly moving: boolean;
  step(step: number, seconds: number): void;
  draw(step: number): void;
  resize(): void;
  stop(): void;
}
export type { World } from './spy/watch';
