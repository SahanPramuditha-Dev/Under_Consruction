/* The timetable of the launch. It stands apart so the page can use it without the 3D code. */

/** Seconds for each number of the countdown: slow enough to read what stands beside it. */
export const BEAT = 1.3;
/** The seconds of each part. Zero is lift-off. */
export const LAUNCH = {
  start: -33,
  sky: [-33, -29.8],
  /** A line of light runs round the tower, and a steel ring comes up along it. */
  seam: [-31, -29.2],
  collar: [-29.5, -27.9],
  sink: [-28.3, -21.7],
  rise: [-21.5, -15.2],
  /** It waits here for the visitor's own dream. */
  hold: -14.4,
  arms: [-8.6, -4.6],
  burn: -3.4,
  boost: -0.35,
  /** The boosters let go, and then the tank. */
  apart: 4.7,
  alone: 7.1,
  /** Above the air. The rest of the way is another picture. */
  space: 9.6,
  tower: [10, 14.6],
  /** The ring goes back into the ground. */
  shut: [14.4, 15.8],
  star: 10.6,
  greeting: 12.2,
} as const;
