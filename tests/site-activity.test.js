import test from 'node:test';
import assert from 'node:assert/strict';
import { CraneActivityController } from '../src/SiteActivityController.js';

test('daytime crane follows its cycle and carries only during the lift sequence', () => {
  const crane = new CraneActivityController();
  const lifting = crane.update({ shift: 'day', activityFactor: 1 }, 24);
  const idle = crane.update({ shift: 'day', activityFactor: 1 }, 24);

  assert.equal(lifting.phase, 24);
  assert.equal(lifting.motion, 1);
  assert.equal(lifting.carryingLoad, true);
  assert.equal(idle.phase, 48);
  assert.equal(idle.carryingLoad, false);
});

test('wrap-up finishes only a latched lift and does not start another cycle', () => {
  const crane = new CraneActivityController();
  crane.update({ shift: 'day', activityFactor: 1 }, 24);
  const finishing = crane.update({ shift: 'wrap_up', activityFactor: 0.8 }, 5);
  const settled = crane.update({ shift: 'wrap_up', activityFactor: 0.7 }, 10);
  const noActiveLift = crane.update({ shift: 'wrap_up', activityFactor: 0.9 }, 20);

  assert.equal(finishing.phase, 29);
  assert.equal(finishing.motion, 1);
  assert.equal(finishing.finishing, true);
  assert.equal(settled.phase, 39);
  assert.equal(settled.carryingLoad, false);
  assert.equal(settled.active, true);
  assert.equal(noActiveLift.phase, 44);
  assert.equal(noActiveLift.active, false);
  assert.equal(noActiveLift.carryingLoad, false);
});

test('a weather interruption finishes a carried load without starting another lift', () => {
  const crane = new CraneActivityController();
  crane.update({ shift: 'day', activityFactor: 1 }, 24);
  const finishing = crane.update({
    shift: 'day',
    activityFactor: 0.05,
    weatherRestricted: true
  }, 8);
  const settled = crane.update({
    shift: 'day',
    activityFactor: 0.05,
    weatherRestricted: true
  }, 12);

  assert.equal(finishing.phase, 32);
  assert.equal(finishing.finishing, true);
  assert.equal(finishing.carryingLoad, true);
  assert.equal(settled.phase, 44);
  assert.equal(settled.active, false);
});

test('closed-site crane remains at standby', () => {
  const crane = new CraneActivityController();
  const night = crane.update({ shift: 'night', activityFactor: 1 }, 22);

  assert.equal(night.phase, 44);
  assert.equal(night.motion, 0);
  assert.equal(night.active, false);
  assert.equal(night.carryingLoad, false);
});
