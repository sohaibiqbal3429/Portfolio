import { clamp, distance } from './math';

export type PointerSample = {
  x: number;
  y: number;
  t: number;
};

export function pointerVelocity(samples: PointerSample[]): { x: number; y: number; speed: number } {
  if (samples.length < 2) return { x: 0, y: 0, speed: 0 };
  const a = samples[samples.length - 2];
  const b = samples[samples.length - 1];
  const dt = Math.max(0.001, (b.t - a.t) / 1000);
  const x = (b.x - a.x) / dt;
  const y = (b.y - a.y) / dt;
  return { x, y, speed: Math.hypot(x, y) };
}

export function magneticOffset(
  pointerX: number,
  pointerY: number,
  rect: DOMRect,
  strength: number
): { x: number; y: number } {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return {
    x: ((pointerX - cx) / rect.width) * strength,
    y: ((pointerY - cy) / rect.height) * strength,
  };
}

export function tiltFromPointer(
  pointerX: number,
  pointerY: number,
  rect: DOMRect,
  max = 10
): { rotateX: number; rotateY: number } {
  const px = (pointerX - rect.left) / rect.width;
  const py = (pointerY - rect.top) / rect.height;
  return {
    rotateX: clamp((0.5 - py) * max * 2, -max, max),
    rotateY: clamp((px - 0.5) * max * 2, -max, max),
  };
}

export function hoverProximity(pointerX: number, pointerY: number, rect: DOMRect, radius = 180): number {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dist = distance(pointerX, pointerY, cx, cy);
  return clamp(1 - dist / radius, 0, 1);
}

export function dragProgress(start: number, current: number, size: number): number {
  return clamp((current - start) / Math.max(1, size), -1, 1);
}

export function swipeDirection(dx: number, dy: number): 'left' | 'right' | 'up' | 'down' | 'none' {
  if (Math.hypot(dx, dy) < 24) return 'none';
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'right' : 'left';
  return dy > 0 ? 'down' : 'up';
}

export function rubberBand(value: number, limit: number, constant = 0.55): number {
  if (Math.abs(value) <= limit) return value;
  const overflow = Math.abs(value) - limit;
  const banded = limit + (overflow * constant) / (1 + overflow / limit);
  return Math.sign(value) * banded;
}
