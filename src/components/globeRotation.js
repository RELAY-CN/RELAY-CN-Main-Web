// 地球旋转的纯计算部分：拖拽增量、甩动速度和每帧推进。
// 抽出来是为了能脱离 WebGL 直接跑单测（本地无 GPU 时也能验证手感参数）。

/**
 * 基准帧长 16.7 ms 下的自转弧度增量，实际推进按帧时长缩放。
 */
export const ROTATION_STEP = 0.0042; // 每帧自转步长：约 25 秒一圈
/**
 * 水平拖动每像素换算的弧度；同时作为纵向拖动的基础灵敏度。
 */
export const DRAG_SENSITIVITY = 0.0055; // 每像素对应的弧度
/**
 * 纵向倾角相对水平转角的缩放系数。
 */
export const DRAG_TILT_RATIO = 0.6; // 纵向拖动的倾斜幅度（相对横向）
/**
 * 允许的最小倾角，单位为弧度。
 */
export const THETA_MIN = -1.1;
/**
 * 允许的最大倾角，单位为弧度。
 */
export const THETA_MAX = 1.1;
/**
 * 每 16.7 ms 保留的惯性速度比例，按实际帧时长进行指数缩放。
 */
export const INERTIA_DECAY = 0.93; // 松手后每帧速度衰减
/**
 * 惯性停止阈值，单位为弧度/ms；等于阈值时也视为停止。
 */
export const INERTIA_STOP = 0.00002; // 绝对值不超过该速度视为停止（弧度/毫秒）
/**
 * 甩动速度绝对值上限，单位为弧度/ms。
 */
export const MAX_FLICK = 0.0025; // 甩动速度上限（弧度/毫秒）
/**
 * 调用方在松手后恢复自转所等待的毫秒数。
 */
export const AUTO_RESUME_DELAY = 2000; // 松手后多久恢复自转
/**
 * 单帧参与旋转计算的最大毫秒数，用于限制恢复前台时的跳变。
 */
export const MAX_FRAME_DELTA = 48; // 切后台回来时的超大帧间隔要截断

/**
 * 将有限数值限制到闭区间；调用方保证 min 不大于 max。
 * @param {number} value 待限制的值。
 * @param {number} min 下界。
 * @param {number} max 上界。
 * @returns {number} 区间内的值；NaN 输入仍为 NaN。
 */
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * 将像素拖动增量换算为转角，不修改传入状态；水平转角不取模，倾角受上下界限制。
 * @param {{phi: number, theta: number}} angles 当前角度，单位为弧度。
 * @param {number} deltaX 水平像素增量。
 * @param {number} deltaY 纵向像素增量。
 * @returns {{phi: number, theta: number}} 更新后的弧度角度。
 */
export const applyDrag = ({ phi, theta }, deltaX, deltaY) => ({
  phi: phi + deltaX * DRAG_SENSITIVITY,
  theta: clamp(theta + deltaY * DRAG_SENSITIVITY * DRAG_TILT_RATIO, THETA_MIN, THETA_MAX),
});

/**
 * 根据水平拖动计算带方向的甩动速度，并限制绝对值不超过 MAX_FLICK。
 * @param {number} deltaX 水平像素增量。
 * @param {number} elapsedMs 采样间隔毫秒数，计算时至少按 1 ms 处理。
 * @returns {number} 弧度/ms；调用方应传入有限数值。
 */
export const flickVelocity = (deltaX, elapsedMs) => clamp(
  (deltaX * DRAG_SENSITIVITY) / Math.max(elapsedMs, 1),
  -MAX_FLICK,
  MAX_FLICK,
);

const normalizeDelta = (deltaMs) => {
  if (!Number.isFinite(deltaMs) || deltaMs <= 0) {
    return 16.7;
  }
  return Math.min(deltaMs, MAX_FRAME_DELTA);
};

/**
 * 推进一个渲染帧，不修改传入状态。离屏或减少动态时清除速度；拖动中保持状态。
 * 松手后先消耗惯性，速度绝对值不超过阈值时按 autoRotate 决定是否自转。
 * @param {object} state 当前交互状态。
 * @param {number} state.phi 水平转角，单位为弧度。
 * @param {number} state.velocity 惯性速度，单位为弧度/ms。
 * @param {boolean} state.isDragging 是否正在拖动。
 * @param {boolean} state.autoRotate 是否允许无惯性时自转。
 * @param {boolean} state.reduceMotion 是否启用减少动态效果。
 * @param {boolean} state.inView 地球是否处于可见区域。
 * @param {number} deltaMs 帧间隔；非有限值或非正值按 16.7 ms，正值最多按 48 ms。
 * @returns {{phi: number, velocity: number}} 下一帧的角度与速度。
 */
export const stepRotation = ({ phi, velocity, isDragging, autoRotate, reduceMotion, inView }, deltaMs) => {
  const delta = normalizeDelta(deltaMs);

  // 减少动态和离屏状态同时停止自转与松手惯性，直接拖动仍由 applyDrag 响应。
  if (reduceMotion || !inView) {
    return { phi, velocity: 0 };
  }

  if (isDragging) {
    return { phi, velocity };
  }

  if (Math.abs(velocity) > INERTIA_STOP) {
    return {
      phi: phi + velocity * delta,
      velocity: velocity * Math.pow(INERTIA_DECAY, delta / 16.7),
    };
  }

  if (autoRotate) {
    return { phi: phi + ROTATION_STEP * (delta / 16.7), velocity: 0 };
  }

  return { phi, velocity: 0 };
};
