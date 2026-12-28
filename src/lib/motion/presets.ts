import { easeTokens, type EasingName } from './easing';

export type MotionPreset = {
  id: string;
  duration: number;
  delay: number;
  easing: EasingName;
  y: number;
  x: number;
  scale: number;
  opacity: number;
  blur: number;
  rotate: number;
  stagger: number;
};

function preset(
  id: string,
  partial: Partial<MotionPreset> & Pick<MotionPreset, 'duration'>
): MotionPreset {
  return {
    id,
    delay: 0,
    easing: 'luxury',
    y: 0,
    x: 0,
    scale: 1,
    opacity: 1,
    blur: 0,
    rotate: 0,
    stagger: 0.08,
    ...partial,
  };
}

export const motionPresets: Record<string, MotionPreset> = {
  heroKicker: preset('heroKicker', { duration: 0.6, y: 16, opacity: 0, easing: easeTokens.heroReveal }),
  heroTitle: preset('heroTitle', { duration: 0.95, y: 80, opacity: 0, easing: 'editorial', stagger: 0.1 }),
  heroCopy: preset('heroCopy', { duration: 0.7, delay: 0.45, y: 18, opacity: 0 }),
  heroCta: preset('heroCta', { duration: 0.7, delay: 0.58, y: 18, opacity: 0 }),
  heroMark: preset('heroMark', { duration: 0.9, delay: 0.35, scale: 0.92, opacity: 0 }),
  navDrop: preset('navDrop', { duration: 0.6, y: -24, opacity: 0 }),
  sectionHead: preset('sectionHead', { duration: 0.8, y: 36, opacity: 0, easing: 'editorial' }),
  sectionBody: preset('sectionBody', { duration: 0.7, y: 24, opacity: 0, stagger: 0.1 }),
  cardRise: preset('cardRise', { duration: 0.65, y: 28, opacity: 0, stagger: 0.06 }),
  cardTilt: preset('cardTilt', { duration: 0.35, rotate: 0, easing: 'snappy' }),
  flagshipIn: preset('flagshipIn', { duration: 1.05, y: 48, opacity: 0, scale: 0.98 }),
  flagshipChart: preset('flagshipChart', { duration: 1.4, opacity: 0, easing: 'cinematic' }),
  aiStep: preset('aiStep', { duration: 0.55, x: -18, opacity: 0, stagger: 0.09 }),
  aiTerminal: preset('aiTerminal', { duration: 0.8, y: 20, opacity: 0 }),
  skillNode: preset('skillNode', { duration: 0.4, y: 10, opacity: 0, stagger: 0.04 }),
  timelineItem: preset('timelineItem', { duration: 0.6, y: 22, opacity: 0, stagger: 0.08 }),
  eduCard: preset('eduCard', { duration: 0.5, y: 24, opacity: 0, stagger: 0.08 }),
  contactForm: preset('contactForm', { duration: 0.6, y: 24, opacity: 0 }),
  modalIn: preset('modalIn', { duration: 0.45, y: 40, opacity: 0 }),
  modalOut: preset('modalOut', { duration: 0.3, y: 24, opacity: 0 }),
  marquee: preset('marquee', { duration: 28, easing: 'linear' }),
  preloader: preset('preloader', { duration: 1.6, easing: 'cinematic' }),
  cursor: preset('cursor', { duration: 0.18, easing: 'outQuart' }),
  count: preset('count', { duration: 1.6, easing: 'outCubic' }),
  scramble: preset('scramble', { duration: 1.1, easing: 'editorial' }),
  orbit: preset('orbit', { duration: 12, easing: 'linear' }),
  aurora: preset('aurora', { duration: 18, easing: 'linear' }),
  candle: preset('candle', { duration: 1.8, easing: 'cinematic' }),
  grain: preset('grain', { duration: 0.2, opacity: 0.09 }),
};

export function getPreset(id: keyof typeof motionPresets | string): MotionPreset {
  return motionPresets[id] ?? motionPresets.sectionBody;
}

export function staggerDelay(presetId: string, index: number): number {
  const item = getPreset(presetId);
  return item.delay + index * item.stagger;
}

export const presetList = Object.values(motionPresets);
