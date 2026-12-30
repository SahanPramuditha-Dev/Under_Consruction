/** The real car behind the one in the city: the Ford Mustang Shelby GT500 of 2013, with Ford's figures and, for 0 to 60, a measured time. */
export const CAR = {
  /** km/h: 202 mph, as Ford gave it. */
  top: 325,
  facts: [
    ['Top speed', '325', 'km/h'],
    ['0 to 60 mph', '3.5', 'seconds'],
    ['Power', '662', 'hp'],
    ['Torque', '856', 'Nm'],
    ['Engine', '5.8 L', 'supercharged V8'],
    ['Gearbox', '6-speed', 'manual'],
  ],
} as const;
