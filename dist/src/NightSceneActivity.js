const clamp01 = value => Math.max(0, Math.min(1, value));

const smoothstep = (start, end, value) => {
  const progress = clamp01((value - start) / (end - start));
  return progress * progress * (3 - 2 * progress);
};

const lerpAngle = (start, end, progress) => {
  const difference = ((end - start + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return start + difference * progress;
};

export function getNightActivityFactor(hour) {
  const value = Number(hour);
  if (!Number.isFinite(value)) return 0;
  const localHour = ((value % 24) + 24) % 24;
  if (localHour >= 18.5 && localHour < 19.25) {
    return smoothstep(18.5, 19.25, localHour);
  }
  if (localHour >= 19.25 || localHour < 5.5) return 1;
  if (localHour < 8) return 1 - smoothstep(5.5, 7.5, localHour);
  return 0;
}

export class NightSceneActivity {
  constructor(random = Math.random) {
    this.random = random;
    this.guardWaypoints = [
      { x: -6, z: 9 },
      { x: -8.1, z: 7.8 },
      { x: 8.1, z: 7.8 },
      { x: 8.1, z: -5.5 },
      { x: -8.1, z: -5.5 },
      { x: -8.1, z: 7.8 },
      { x: -6, z: 9 }
    ];
    this.guard = {
      state: 'inactive',
      visible: false,
      x: -6,
      z: 9,
      heading: 0,
      targetHeading: 0,
      fromHeading: 0,
      fromX: -6,
      fromZ: 9,
      toX: -6,
      toZ: 9,
      routeIndex: 0,
      targetIndex: 0,
      elapsed: 0,
      duration: 0,
      gait: 0,
      inspect: 0,
      phase: this.random() * Math.PI * 2
    };
    this.vehicle = {
      state: 'offsite',
      visible: false,
      headlights: false,
      x: -38,
      z: 11.4,
      heading: 0,
      exitX: 30,
      fromX: -38,
      toX: 10,
      elapsed: 0,
      duration: 0,
      timer: 12 + this.random() * 14
    };
    this.office = {
      active: false,
      visible: false,
      progress: 0,
      direction: 1,
      elapsed: 0,
      duration: 0,
      timer: 18 + this.random() * 28
    };
    this.result = {
      activityFactor: 0,
      securityPatrol: false,
      guard: this.guard,
      vehicle: this.vehicle,
      office: this.office
    };
  }

  update(snapshot, deltaSeconds = 0.016) {
    const delta = Math.max(0, Number(deltaSeconds) || 0);
    const activityFactor = getNightActivityFactor(snapshot?.hour ?? 12);
    const rainFactor = snapshot?.smoothed?.rainFactor ?? 0;
    const stormFactor = snapshot?.smoothed?.stormFactor ?? 0;
    const securityAllowed = stormFactor <= 0.4 && rainFactor < 0.45;

    this.updateGuard(delta, activityFactor, securityAllowed);
    this.updateVehicle(delta, activityFactor, rainFactor, stormFactor);
    this.updateOffice(delta, activityFactor);

    this.result.activityFactor = activityFactor;
    this.result.securityPatrol = activityFactor > 0.02 && securityAllowed;
    return this.result;
  }

  beginGuardTurn() {
    const guard = this.guard;
    const targetIndex = (guard.routeIndex + 1) % this.guardWaypoints.length;
    const target = this.guardWaypoints[targetIndex];
    guard.targetIndex = targetIndex;
    guard.fromX = guard.x;
    guard.fromZ = guard.z;
    guard.toX = target.x;
    guard.toZ = target.z;
    guard.fromHeading = guard.heading;
    guard.targetHeading = Math.atan2(target.x - guard.x, target.z - guard.z);
    guard.elapsed = 0;
    guard.duration = 0.65 + this.random() * 0.9;
    guard.state = 'turning';
  }

  beginGuardWalk(state = 'walking', target = null) {
    const guard = this.guard;
    const destination = target ?? this.guardWaypoints[guard.targetIndex];
    guard.fromX = guard.x;
    guard.fromZ = guard.z;
    guard.toX = destination.x;
    guard.toZ = destination.z;
    guard.fromHeading = guard.heading;
    guard.targetHeading = Math.atan2(destination.x - guard.x, destination.z - guard.z);
    guard.elapsed = 0;
    guard.duration = Math.max(
      1.5,
      Math.hypot(guard.toX - guard.x, guard.toZ - guard.z) / (1.15 + this.random() * 0.28)
    );
    guard.state = state;
  }

  beginGuardReturn() {
    const guard = this.guard;
    const home = this.guardWaypoints[0];
    if (Math.hypot(home.x - guard.x, home.z - guard.z) < 0.2) {
      guard.state = 'inactive';
      guard.visible = false;
      return;
    }
    this.beginGuardWalk('returning', home);
  }

  finishGuardState() {
    const guard = this.guard;
    guard.elapsed = 0;
    if (guard.state === 'turning') {
      guard.heading = guard.targetHeading;
      this.beginGuardWalk();
    } else if (guard.state === 'walking') {
      guard.x = guard.toX;
      guard.z = guard.toZ;
      guard.routeIndex = guard.targetIndex;
      guard.state = this.random() < 0.58 ? 'inspecting' : 'resting';
      guard.duration = guard.state === 'inspecting'
        ? 2.5 + this.random() * 3.5
        : 1.8 + this.random() * 3.4;
    } else if (guard.state === 'inspecting') {
      guard.state = 'resting';
      guard.duration = 1.8 + this.random() * 3.4;
    } else if (guard.state === 'resting') {
      this.beginGuardTurn();
    } else if (guard.state === 'returning') {
      guard.x = guard.toX;
      guard.z = guard.toZ;
      guard.routeIndex = 0;
      guard.state = 'inactive';
      guard.visible = false;
    }
  }

  applyGuardProgress() {
    const guard = this.guard;
    const progress = guard.duration > 0 ? clamp01(guard.elapsed / guard.duration) : 1;
    if (guard.state === 'walking' || guard.state === 'returning') {
      const eased = smoothstep(0, 1, progress);
      guard.x = guard.fromX + (guard.toX - guard.fromX) * eased;
      guard.z = guard.fromZ + (guard.toZ - guard.fromZ) * eased;
      guard.heading = lerpAngle(guard.fromHeading, guard.targetHeading, eased);
      guard.gait = Math.min(1, progress * 5, (1 - progress) * 5);
    } else if (guard.state === 'turning') {
      guard.heading = lerpAngle(guard.fromHeading, guard.targetHeading, smoothstep(0, 1, progress));
      guard.gait = 0;
    } else {
      guard.gait = 0;
    }
    guard.inspect = guard.state === 'inspecting' ? 1 : 0;
  }

  updateGuard(delta, activityFactor, securityAllowed) {
    const guard = this.guard;
    if (!securityAllowed) {
      guard.visible = false;
      guard.state = 'inactive';
      return;
    }

    if (guard.state === 'inactive') {
      if (activityFactor >= 0.92) {
        guard.state = 'resting';
        guard.elapsed = 0;
        guard.duration = 2.5 + this.random() * 2.5;
      } else {
        guard.visible = false;
        return;
      }
    } else if (activityFactor < 0.92 && guard.state !== 'returning') {
      this.beginGuardReturn();
    }

    if (guard.state === 'returning' || activityFactor >= 0.92) {
      let remaining = delta;
      let transitions = 0;
      this.applyGuardProgress();
      while (remaining > 0 && transitions < 8 && guard.state !== 'inactive') {
        const step = Math.min(remaining, Math.max(0, guard.duration - guard.elapsed));
        guard.elapsed += step;
        remaining -= step;
        this.applyGuardProgress();
        if (guard.elapsed + 1e-8 < guard.duration) break;
        this.finishGuardState();
        transitions += 1;
      }
    }
    guard.visible = guard.state !== 'inactive';
  }

  beginVehicleTravel(state, destination, speed, rainFactor) {
    const vehicle = this.vehicle;
    vehicle.fromX = vehicle.x;
    vehicle.toX = destination;
    vehicle.heading = destination > vehicle.fromX ? 0 : Math.PI;
    vehicle.elapsed = 0;
    vehicle.duration = Math.max(
      2,
      Math.abs(vehicle.toX - vehicle.fromX) / speed * (1 + rainFactor * 0.18)
    );
    vehicle.state = state;
    vehicle.visible = true;
    vehicle.headlights = state !== 'parked';
  }

  updateVehicle(delta, activityFactor, rainFactor, stormFactor) {
    const vehicle = this.vehicle;
    if (vehicle.state === 'offsite') {
      if (activityFactor >= 0.45 && stormFactor < 0.85 && delta > 0) {
        vehicle.timer -= delta;
        if (vehicle.timer <= 0) {
          vehicle.exitX = vehicle.x < 0 ? 30 : -38;
          this.beginVehicleTravel('arriving', 10, 3.7, rainFactor);
        }
      }
      return;
    }

    if (activityFactor < 0.55 && vehicle.state !== 'departing') {
      this.beginVehicleTravel('departing', vehicle.exitX, 4.1, rainFactor);
    }

    if (vehicle.state === 'parked') {
      if (delta > 0) vehicle.timer -= delta;
      if (vehicle.timer <= 0) this.beginVehicleTravel('departing', vehicle.exitX, 4.1, rainFactor);
      return;
    }

    if (delta <= 0) return;
    vehicle.elapsed += delta;
    const progress = clamp01(vehicle.elapsed / vehicle.duration);
    const eased = smoothstep(0, 1, progress);
    vehicle.x = vehicle.fromX + (vehicle.toX - vehicle.fromX) * eased;
    if (progress < 1) return;

    vehicle.x = vehicle.toX;
    if (vehicle.state === 'arriving') {
      vehicle.state = 'parked';
      vehicle.headlights = false;
      vehicle.elapsed = 0;
      vehicle.duration = 0;
      vehicle.timer = 10 + this.random() * 12;
    } else {
      vehicle.state = 'offsite';
      vehicle.visible = false;
      vehicle.headlights = false;
      vehicle.timer = 48 + this.random() * 42;
    }
  }

  updateOffice(delta, activityFactor) {
    const office = this.office;
    if (activityFactor <= 0.02) {
      office.active = false;
      office.visible = false;
      office.progress = 0;
      return;
    }
    if (delta > 0) {
      if (office.active) {
        office.elapsed += delta;
        office.progress = clamp01(office.elapsed / office.duration);
        if (office.progress >= 1) {
          office.active = false;
          office.elapsed = 0;
          office.progress = 0;
          office.timer = 34 + this.random() * 34;
        }
      } else if (activityFactor > 0.15) {
        office.timer -= delta;
        if (office.timer <= 0) {
          office.active = true;
          office.elapsed = 0;
          office.duration = 4 + this.random() * 4;
          office.direction = this.random() < 0.5 ? -1 : 1;
        }
      }
    }
    office.visible = office.active;
  }
}
