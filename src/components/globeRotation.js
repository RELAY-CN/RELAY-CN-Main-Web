// 地球旋转的纯计算部分：拖拽增量、甩动速度和每帧推进。
// 抽出来是为了能脱离 WebGL 直接跑单测（本地无 GPU 时也能验证手感参数）。

export const ROTATION_STEP = 0.0042; // 每帧自转步长：约 25 秒一圈
export const DRAG_SENSITIVITY = 0.0055; // 每像素对应的弧度
export const DRAG_TILT_RATIO = 0.6; // 纵向拖动的倾斜幅度（相对横向）
export const THETA_MIN = -1.1;
export const THETA_MAX = 1.1;
export const INERTIA_DECAY = 0.93; // 松手后每帧速度衰减
export const INERTIA_STOP = 0.00002; // 小于该速度视为停止（弧度/毫秒）
export const MAX_FLICK = 0.0025; // 甩动速度上限（弧度/毫秒）
export const AUTO_RESUME_DELAY = 2000; // 松手后多久恢复自转
export const MAX_FRAME_DELTA = 48; // 切后台回来时的超大帧间隔要截断

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** 拖动增量 → 新的角度（水平转经度，纵向调倾角） */
export const applyDrag = ({ phi, theta }, deltaX, deltaY) => ({
  phi: phi + deltaX * DRAG_SENSITIVITY,
  theta: clamp(theta + deltaY * DRAG_SENSITIVITY * DRAG_TILT_RATIO, THETA_MIN, THETA_MAX),
});

/** 甩动速度：弧度/毫秒，带上限 */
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

/** 每帧推进：拖动中不动，松手后先走惯性，停下后恢复自转 */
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
