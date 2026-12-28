import { clamp01, inverseLerp, remap } from './math';
import { ease, type EasingName } from './easing';

export type ScrollRange = {
  start: number;
  end: number;
};

export function scrollProgress(scrollY: number, start: number, end: number): number {
  return clamp01(inverseLerp(start, end, scrollY));
}

export function sectionProgress(rectTop: number, rectHeight: number, viewport: number): number {
  const start = viewport * 0.82;
  const end = -rectHeight * 0.25;
  return clamp01(inverseLerp(start, end, rectTop));
}

export function parallax(progress: number, distance: number, easing: EasingName = 'linear'): number {
  return remap(ease(easing, progress), 0, 1, 0, distance);
}

export function stickyIndex(progress: number, count: number): number {
  return Math.min(count - 1, Math.floor(progress * count));
}

export function chapterBlend(progress: number, count: number): { index: number; local: number } {
  const scaled = progress * count;
  const index = Math.min(count - 1, Math.floor(scaled));
  return { index, local: scaled - index };
}

export function pinProgress(scrollY: number, pinStart: number, pinLength: number): number {
  return clamp01((scrollY - pinStart) / Math.max(1, pinLength));
}

export function revealFromViewport(elementTop: number, viewport: number, start = 0.85, end = 0.35): number {
  return clamp01(inverseLerp(viewport * start, viewport * end, elementTop));
}

export function horizontalShift(progress: number, width: number, panels: number): number {
  return -progress * width * (panels - 1);
}

export function scrollVelocity(current: number, previous: number, dt: number): number {
  return dt > 0 ? (current - previous) / dt : 0;
}

export function dampScroll(current: number, target: number, amount: number): number {
  return current + (target - current) * amount;
}
