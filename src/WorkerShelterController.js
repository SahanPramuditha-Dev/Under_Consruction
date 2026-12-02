const SHELTER_SLOTS = [
  { x: -13.7, y: 0, z: -1.8 },
  { x: -14.4, y: 0, z: -0.3 },
  { x: -13.7, y: 0, z: 1.1 }
];

const point = (x, y, z) => ({ x, y, z });
const copyPoint = ({ x, y, z }) => point(x, y, z);
const isInsideHouse = ({ x, z }) => x >= -5.3 && x <= 5.3 && z >= -3.8 && z <= 3.8;
const isInsideOffice = ({ x, z }) => x >= -15.2 && x <= -12.8 && z >= -4 && z <= 2;
const laneFor = order => 5.4 + (order - 1) * 0.45;
const officeSlotFor = order => SHELTER_SLOTS[order] ?? SHELTER_SLOTS[0];

function routeToShelter(start, order) {
  const lane = laneFor(order);
  if (isInsideOffice(start)) return [copyPoint(officeSlotFor(order))];

  const route = [];
  if (isInsideHouse(start)) {
    route.push(
      point(0, start.y, 2.2),
      point(0, start.y, 3.7),
      point(0, .35, 3.8),
      point(0, .26, 4.55),
      point(0, 0, lane)
    );
  } else {
    route.push(point(start.x, 0, lane));
  }
  route.push(
    point(-10.5, 0, lane),
    point(-10.5, 0, 2.6),
    point(-12.2, 0, 2.6),
    point(-12.2, 0, .6),
    point(-13.3, 0, .6),
    copyPoint(officeSlotFor(order))
  );
  return route;
}

function routeFromOfficeToTask(target, order) {
  const lane = laneFor(order);
  const route = [
    point(-12.2, 0, .6),
    point(-12.2, 0, 2.6),
    point(-10.5, 0, 2.6),
    point(-10.5, 0, lane)
  ];
  if (isInsideHouse(target)) {
    route.push(
      point(0, 0, lane),
      point(0, .26, 4.55),
      point(0, .35, 3.8),
      point(0, target.y, 2.2)
    );
  } else {
    route.push(point(target.x, 0, lane));
  }
  route.push(copyPoint(target));
  return route;
}

function routeFromStartToTask(start, target, order) {
  const lane = laneFor(order);
  const startInside = isInsideHouse(start);
  const targetInside = isInsideHouse(target);
  if (startInside && targetInside) {
    return [point(0, start.y, 2.2), copyPoint(target)];
  }
  if (startInside) {
    return [
      point(0, start.y, 2.2),
      point(0, start.y, 3.7),
      point(0, .35, 3.8),
      point(0, .26, 4.55),
      point(0, 0, lane),
      point(target.x, 0, lane),
      copyPoint(target)
    ];
  }
  if (targetInside) {
    return [
      point(start.x, 0, lane),
      point(0, 0, lane),
      point(0, .26, 4.55),
      point(0, .35, 3.8),
      point(0, target.y, 2.2),
      copyPoint(target)
    ];
  }
  return [
    point(start.x, 0, lane),
    point(target.x, 0, lane),
    copyPoint(target)
  ];
}

function setPosition(position, value) {
  position.x = value.x;
  position.y = value.y;
  position.z = value.z;
}

function beginShelter(state, position, order) {
  const start = copyPoint(position);
  state.path = [start, ...routeToShelter(start, order)];
  state.nextIndex = 1;
  state.wait = order * 1.5;
  state.phase = state.wait > 0 ? 'waiting' : 'evacuating';
}

function beginReturn(state, position, target, order) {
  if (state.phase === 'sheltered') {
    state.path = [copyPoint(position), ...routeFromOfficeToTask(target, order)];
  } else {
    const start = state.path[0];
    const backtrack = state.path.slice(0, state.nextIndex).reverse();
    state.path = [
      ...backtrack,
      ...routeFromStartToTask(start, target, order)
    ];
  }
  state.nextIndex = state.path.length > 1 ? 1 : 0;
  state.wait = 0;
  state.phase = 'returning';
}

function advanceRoute(state, position, delta) {
  let distanceToTravel = 1.65 * Math.max(0, delta);
  while (state.nextIndex < state.path.length) {
    const target = state.path[state.nextIndex];
    const dx = target.x - position.x;
    const dy = target.y - position.y;
    const dz = target.z - position.z;
    const distance = Math.hypot(dx, dy, dz);
    if (distance < .001) {
      setPosition(position, target);
      state.nextIndex++;
      continue;
    }
    if (distanceToTravel <= 0) break;
    const step = Math.min(distance, distanceToTravel);
    const amount = step / distance;
    position.x += dx * amount;
    position.y += dy * amount;
    position.z += dz * amount;
    distanceToTravel -= step;
    if (step < distance) break;
    setPosition(position, target);
    state.nextIndex++;
  }

  if (state.nextIndex >= state.path.length) {
    state.phase = state.phase === 'evacuating' ? 'sheltered' : 'working';
    state.currentPosition = state.phase === 'sheltered' ? copyPoint(position) : null;
  } else {
    state.currentPosition = copyPoint(position);
  }
}

export function createWorkerShelterState() {
  return {
    phase: 'working',
    path: [],
    nextIndex: 0,
    wait: 0,
    currentPosition: null
  };
}

export function updateWorkerShelter(state, position, taskPosition, shelterRequired, delta, order = 0) {
  const taskTarget = copyPoint(taskPosition);
  if (state.phase === 'working') {
    if (!shelterRequired) return state.phase;
    beginShelter(state, position, order);
  } else {
    if (state.currentPosition) setPosition(position, state.currentPosition);
    if (shelterRequired && state.phase === 'returning') {
      beginShelter(state, position, order);
    } else if (!shelterRequired && state.phase !== 'returning') {
      beginReturn(state, position, taskTarget, order);
    }
  }

  if (state.phase === 'sheltered') {
    state.currentPosition = copyPoint(position);
    return state.phase;
  }

  if (state.phase === 'waiting') {
    const waitElapsed = Math.min(state.wait, Math.max(0, delta));
    state.wait -= waitElapsed;
    if (state.wait > 0) {
      state.currentPosition = copyPoint(position);
      return state.phase;
    }
    state.phase = 'evacuating';
    delta = Math.max(0, delta) - waitElapsed;
  }

  advanceRoute(state, position, delta);
  return state.phase;
}
