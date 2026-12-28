import { clamp01, lerp } from './math';
import { ease, type EasingName } from './easing';

export function interpolateNumber(from: number, to: number, t: number, easing: EasingName = 'linear'): number {
  return lerp(from, to, ease(easing, t));
}

export function interpolateColor(
  from: [number, number, number],
  to: [number, number, number],
  t: number
): [number, number, number] {
  const p = clamp01(t);
  return [
    Math.round(lerp(from[0], to[0], p)),
    Math.round(lerp(from[1], to[1], p)),
    Math.round(lerp(from[2], to[2], p)),
  ];
}

export function interpolateKeyframes(frames: Array<{ t: number; v: number }>, t: number): number {
  if (frames.length === 0) return 0;
  if (t <= frames[0].t) return frames[0].v;
  if (t >= frames[frames.length - 1].t) return frames[frames.length - 1].v;
  for (let i = 0; i < frames.length - 1; i += 1) {
    const a = frames[i];
    const b = frames[i + 1];
    if (t >= a.t && t <= b.t) {
      const local = (t - a.t) / (b.t - a.t || 1);
      return lerp(a.v, b.v, local);
    }
  }
  return frames[frames.length - 1].v;
}

export function interpolatePath(
  points: Array<{ x: number; y: number }>,
  t: number
): { x: number; y: number } {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];
  const scaled = clamp01(t) * (points.length - 1);
  const index = Math.floor(scaled);
  const next = points[Math.min(points.length - 1, index + 1)];
  const local = scaled - index;
  return {
    x: lerp(points[index].x, next.x, local),
    y: lerp(points[index].y, next.y, local),
  };
}

export function pingPongProgress(time: number, duration: number): number {
  const cycle = (time / duration) % 2;
  return cycle < 1 ? cycle : 2 - cycle;
}
