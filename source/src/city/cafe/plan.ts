/** The measures of the coffee shop, from the middle of its floor. The window (+z) looks at the railway, and the door is in the side towards the station (+x). */
export const FRONT = 3;
export const FLOOR = 0.2;
export const CEILING = 3.42;
/** The window: from the left to the right, and from the sill to the top. */
export const PANE = { x: 2.5, low: 0.98, high: 3.02 };
export const DOOR = { z: -0.6, w: 1.5, h: 2.75 };
/** The middle of the table by the window, and its size. The top is at this height. */
export const TABLE = { x: 0, y: 1.04, z: 1.72, r: 0.8 } as const;
/** Where a drink stands on the table: in front of the chair, on the right. */
export const SERVED = [-0.19, 1.045, 1.24] as const;
export const BOARD = { x: -4.32, y: 2.0, z: 0.3 };

export const WALL = '#e9b45f';
export const GREEN = '#234a40';
export const DEEP = '#1a372f';
export const ROOF = '#2f7f7c';
export const FRAME = '#5e4030';
export const OAK = '#a8743f';
export const FLOORING = '#8f6238';
export const TILED = '#dfe4d4';
export const SAGE = '#5c7f6c';
export const LEATHER = '#9a5230';
export const BRASS = '#d9a648';
export const MARBLE = '#b9b0a1';
export const SLAB = '#c2b8a6';
