import { getPreset, staggerDelay } from './presets';
import { ease } from './easing';
import { clamp01 } from './math';

export type DirectedStyle = {
  opacity: number;
  transform: string;
  filter?: string;
};

export function directedReveal(presetId: string, progress: number, index = 0): DirectedStyle {
  const preset = getPreset(presetId);
  const local = clamp01((progress - staggerDelay(presetId, index)) / Math.max(0.0001, preset.duration));
  const t = ease(preset.easing, local);
  const y = preset.y * (1 - t);
  const x = preset.x * (1 - t);
  const scale = preset.scale + (1 - preset.scale) * t;
  const rotate = preset.rotate * (1 - t);
  const opacity = preset.opacity + (1 - preset.opacity) * t;
  return {
    opacity,
    transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`,
    filter: preset.blur ? `blur(${preset.blur * (1 - t)}px)` : undefined,
  };
}

export function applyDirectedStyle(element: HTMLElement, style: DirectedStyle): void {
  element.style.opacity = `${style.opacity}`;
  element.style.transform = style.transform;
  if (style.filter) element.style.filter = style.filter;
}

export function revealChildren(root: HTMLElement, presetId: string, progress: number): void {
  Array.from(root.children).forEach((child, index) => {
    if (child instanceof HTMLElement) {
      applyDirectedStyle(child, directedReveal(presetId, progress, index));
    }
  });
}

export class SceneDirector {
  progress = 0;
  reduced = false;

  constructor(reduced = false) {
    this.reduced = reduced;
  }

  setProgress(value: number): void {
    this.progress = this.reduced ? 1 : clamp01(value);
  }

  style(presetId: string, index = 0): DirectedStyle {
    if (this.reduced) {
      return { opacity: 1, transform: 'none' };
    }
    return directedReveal(presetId, this.progress, index);
  }
}
