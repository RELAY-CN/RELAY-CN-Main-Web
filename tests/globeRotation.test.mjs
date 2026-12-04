import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  applyDrag, flickVelocity, stepRotation,
  THETA_MIN, THETA_MAX, MAX_FLICK, MAX_FRAME_DELTA, INERTIA_STOP,
} from '../src/components/globeRotation.js';

const state = { phi: 1, velocity: 0, isDragging: false, autoRotate: true, reduceMotion: false, inView: true };

test('拖动保留方向并限制上下倾角', () => {
  const start = { phi: 1, theta: 0 };
  const right = applyDrag(start, 10, 0);
  assert(right.phi > start.phi);
  assert.deepEqual(applyDrag(right, -10, 0), start);
  assert.equal(applyDrag(start, 0, 10000).theta, THETA_MAX);
  assert.equal(applyDrag(start, 0, -10000).theta, THETA_MIN);
  assert.deepEqual(start, { phi: 1, theta: 0 });
});

test('甩动速度双向限幅，零时间间隔保持有限值', () => {
  assert.equal(flickVelocity(10000, 0), MAX_FLICK);
  assert.equal(flickVelocity(-10000, 0), -MAX_FLICK);
  assert.equal(flickVelocity(0, 0), 0);
  assert.equal(flickVelocity(1, 20), -flickVelocity(-1, 20));
});

test('等时长自转不依赖帧率，超长帧限制跳转距离', () => {
  function advance(frames, delta) {
    let next = { ...state };
    for (let i = 0; i < frames; i++) next = { ...next, ...stepRotation(next, delta) };
    return next.phi;
  }
  assert(Math.abs(advance(60, 1000 / 60) - advance(30, 1000 / 30)) < 1e-12);
  assert(advance(60, 1000 / 60) > state.phi);
  assert.deepEqual(stepRotation(state, 10000), stepRotation(state, MAX_FRAME_DELTA));
  for (const delta of [0, -10, NaN, Infinity]) {
    assert.deepEqual(stepRotation(state, delta), stepRotation(state, 16.7));
  }
});

test('拖动暂停自动推进，离屏与减少动态清除惯性', () => {
  const moving = { ...state, velocity: MAX_FLICK };
  assert.deepEqual(stepRotation({ ...moving, isDragging: true }, 16.7), { phi: 1, velocity: MAX_FLICK });
  for (const flags of [{ inView: false }, { reduceMotion: true }]) {
    assert.deepEqual(stepRotation({ ...moving, ...flags }, 16.7), { phi: 1, velocity: 0 });
  }
});

test('惯性衰减直至停止，等待恢复期间保持静止', () => {
  for (const direction of [-1, 1]) {
    let next = { ...state, autoRotate: false, velocity: direction * MAX_FLICK };
    const first = stepRotation(next, 16.7);
    assert(direction * (first.phi - next.phi) > 0);
    assert(direction * first.velocity > 0 && Math.abs(first.velocity) < MAX_FLICK);
    for (let i = 0; i < 200; i++) {
      const updated = stepRotation(next, 16.7);
      assert(direction * (updated.phi - next.phi) >= 0);
      assert(Math.abs(updated.velocity) <= Math.abs(next.velocity));
      next = { ...next, ...updated };
    }
    assert.equal(next.velocity, 0);
    assert.deepEqual(stepRotation(next, 16.7), { phi: next.phi, velocity: 0 });
  }
  assert.deepEqual(stepRotation({ ...state, autoRotate: false, velocity: INERTIA_STOP }, 16.7), { phi: 1, velocity: 0 });
});
