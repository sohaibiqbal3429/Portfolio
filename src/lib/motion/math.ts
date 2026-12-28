export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function clamp01(value: number): number {
  return clamp(value, 0, 1);
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function inverseLerp(start: number, end: number, value: number): number {
  if (start === end) return 0;
  return (value - start) / (end - start);
}

export function remap(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return lerp(outMin, outMax, clamp01(inverseLerp(inMin, inMax, value)));
}

export function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = clamp01(inverseLerp(edge0, edge1, value));
  return t * t * (3 - 2 * t);
}

export function smootherstep(edge0: number, edge1: number, value: number): number {
  const t = clamp01(inverseLerp(edge0, edge1, value));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function damp(current: number, target: number, lambda: number, dt: number): number {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function wrap(value: number, max: number): number {
  if (max === 0) return 0;
  return ((value % max) + max) % max;
}

export function pingPong(value: number, length: number): number {
  const wrapped = wrap(value, length * 2);
  return length - Math.abs(wrapped - length);
}

export function distance(ax: number, ay: number, bx: number, by: number): number {
  return Math.hypot(bx - ax, by - ay);
}

export function distanceSq(ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax;
  const dy = by - ay;
  return dx * dx + dy * dy;
}

export function angle(ax: number, ay: number, bx: number, by: number): number {
  return Math.atan2(by - ay, bx - ax);
}

export function rotate(x: number, y: number, radians: number): { x: number; y: number } {
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return {
    x: x * cos - y * sin,
    y: x * sin + y * cos,
  };
}

export function polar(radius: number, radians: number): { x: number; y: number } {
  return {
    x: Math.cos(radians) * radius,
    y: Math.sin(radians) * radius,
  };
}

export function mixAngle(from: number, to: number, t: number): number {
  const delta = wrap(to - from + Math.PI, TAU) - Math.PI;
  return from + delta * t;
}

export function hash11(value: number): number {
  const n = Math.sin(value * 127.1) * 43758.5453123;
  return n - Math.floor(n);
}

export function hash21(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function hash22(x: number, y: number): { x: number; y: number } {
  return {
    x: hash21(x, y),
    y: hash21(x + 19.19, y + 7.31),
  };
}

export function seeded(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length) % items.length];
}

export function shuffle<T>(items: T[], random: () => number): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function maxBy<T>(items: T[], score: (item: T) => number): T | undefined {
  if (items.length === 0) return undefined;
  return items.reduce((best, item) => (score(item) > score(best) ? item : best));
}

export function minBy<T>(items: T[], score: (item: T) => number): T | undefined {
  if (items.length === 0) return undefined;
  return items.reduce((best, item) => (score(item) < score(best) ? item : best));
}

export function nearlyEqual(a: number, b: number, epsilon = 0.0001): boolean {
  return Math.abs(a - b) <= epsilon;
}

export function roundTo(value: number, digits: number): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function approach(current: number, target: number, step: number): number {
  if (current < target) return Math.min(target, current + step);
  if (current > target) return Math.max(target, current - step);
  return current;
}

export function oscillate(time: number, frequency: number, amplitude = 1, phase = 0): number {
  return Math.sin(time * frequency * TAU + phase) * amplitude;
}

export function pulse(time: number, frequency: number): number {
  return 0.5 + 0.5 * Math.sin(time * frequency * TAU);
}

export function saw(time: number, frequency: number): number {
  return wrap(time * frequency, 1);
}

export function triangle(time: number, frequency: number): number {
  const t = saw(time, frequency);
  return t < 0.5 ? t * 2 : 2 - t * 2;
}

export function bezier1(t: number, p0: number, p1: number): number {
  return lerp(p0, p1, t);
}

export function bezier2(t: number, p0: number, p1: number, p2: number): number {
  const a = lerp(p0, p1, t);
  const b = lerp(p1, p2, t);
  return lerp(a, b, t);
}

export function bezier3(t: number, p0: number, p1: number, p2: number, p3: number): number {
  const a = bezier2(t, p0, p1, p2);
  const b = bezier2(t, p1, p2, p3);
  return lerp(a, b, t);
}

export function cubicBezier(t: number, x1: number, y1: number, x2: number, y2: number): number {
  let guess = t;
  for (let i = 0; i < 8; i += 1) {
    const x = bezier3(guess, 0, x1, x2, 1);
    const dx = 3 * (1 - guess) * (1 - guess) * x1 + 6 * (1 - guess) * guess * (x2 - x1) + 3 * guess * guess * (1 - x2);
    if (Math.abs(dx) < 1e-6) break;
    guess = clamp01(guess - (x - t) / dx);
  }
  return bezier3(guess, 0, y1, y2, 1);
}

export function catmullRom(t: number, p0: number, p1: number, p2: number, p3: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (
    2 * p1 +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  );
}

export function hermite(t: number, p0: number, m0: number, p1: number, m1: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  const h00 = 2 * t3 - 3 * t2 + 1;
  const h10 = t3 - 2 * t2 + t;
  const h01 = -2 * t3 + 3 * t2;
  const h11 = t3 - t2;
  return h00 * p0 + h10 * m0 + h01 * p1 + h11 * m1;
}

export function saturate(value: number): number {
  return clamp01(value);
}

export function signOrZero(value: number): number {
  if (value > 0) return 1;
  if (value < 0) return -1;
  return 0;
}

export function fract(value: number): number {
  return value - Math.floor(value);
}

export function degrees(radians: number): number {
  return radians / DEG;
}

export function radians(degreesValue: number): number {
  return degreesValue * DEG;
}

export function hypot3(x: number, y: number, z: number): number {
  return Math.hypot(x, y, z);
}

export function normalize2(x: number, y: number): { x: number; y: number } {
  const length = Math.hypot(x, y) || 1;
  return { x: x / length, y: y / length };
}

export function dot2(ax: number, ay: number, bx: number, by: number): number {
  return ax * bx + ay * by;
}

export function cross2(ax: number, ay: number, bx: number, by: number): number {
  return ax * by - ay * bx;
}

export function project(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): { x: number; y: number; t: number } {
  const dx = bx - ax;
  const dy = by - ay;
  const lengthSq = dx * dx + dy * dy || 1;
  const t = clamp01(((px - ax) * dx + (py - ay) * dy) / lengthSq);
  return { x: ax + dx * t, y: ay + dy * t, t };
}

export function inRect(
  x: number,
  y: number,
  left: number,
  top: number,
  width: number,
  height: number
): boolean {
  return x >= left && x <= left + width && y >= top && y <= top + height;
}

export function circleContains(cx: number, cy: number, radius: number, x: number, y: number): boolean {
  return distanceSq(cx, cy, x, y) <= radius * radius;
}

export function easeToward(current: number, target: number, amount: number): number {
  return current + (target - current) * clamp01(amount);
}

export function frameDelta(now: number, previous: number, max = 0.05): number {
  return clamp((now - previous) / 1000, 0, max);
}

export function fpsFromDelta(dt: number): number {
  return dt > 0 ? 1 / dt : 60;
}

export function percent(value: number, total: number): number {
  return total === 0 ? 0 : (value / total) * 100;
}

export function formatCount(value: number): string {
  if (value >= 1000) return `${roundTo(value / 1000, 1)}k`;
  return `${Math.round(value)}`;
}
