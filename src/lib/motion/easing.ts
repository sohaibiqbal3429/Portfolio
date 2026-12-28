import { clamp01, cubicBezier } from './math';

export type EasingName =
  | 'linear'
  | 'inSine'
  | 'outSine'
  | 'inOutSine'
  | 'inQuad'
  | 'outQuad'
  | 'inOutQuad'
  | 'inCubic'
  | 'outCubic'
  | 'inOutCubic'
  | 'inQuart'
  | 'outQuart'
  | 'inOutQuart'
  | 'inQuint'
  | 'outQuint'
  | 'inOutQuint'
  | 'inExpo'
  | 'outExpo'
  | 'inOutExpo'
  | 'inCirc'
  | 'outCirc'
  | 'inOutCirc'
  | 'inBack'
  | 'outBack'
  | 'inOutBack'
  | 'inElastic'
  | 'outElastic'
  | 'inOutElastic'
  | 'inBounce'
  | 'outBounce'
  | 'inOutBounce'
  | 'luxury'
  | 'editorial'
  | 'snappy'
  | 'cinematic'
  | 'softRise'
  | 'hardCut';

export type EasingFn = (t: number) => number;

const BACK = 1.70158;
const BACK_IO = BACK * 1.525;
const ELASTIC = (2 * Math.PI) / 3;

export const easings: Record<EasingName, EasingFn> = {
  linear: (t) => t,
  inSine: (t) => 1 - Math.cos((t * Math.PI) / 2),
  outSine: (t) => Math.sin((t * Math.PI) / 2),
  inOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
  inQuad: (t) => t * t,
  outQuad: (t) => 1 - (1 - t) * (1 - t),
  inOutQuad: (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
  inCubic: (t) => t * t * t,
  outCubic: (t) => 1 - (1 - t) ** 3,
  inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  inQuart: (t) => t ** 4,
  outQuart: (t) => 1 - (1 - t) ** 4,
  inOutQuart: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
  inQuint: (t) => t ** 5,
  outQuint: (t) => 1 - (1 - t) ** 5,
  inOutQuint: (t) => (t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2),
  inExpo: (t) => (t === 0 ? 0 : 2 ** (10 * t - 10)),
  outExpo: (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t)),
  inOutExpo: (t) => {
    if (t === 0 || t === 1) return t;
    return t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2;
  },
  inCirc: (t) => 1 - Math.sqrt(1 - t * t),
  outCirc: (t) => Math.sqrt(1 - (t - 1) ** 2),
  inOutCirc: (t) =>
    t < 0.5
      ? (1 - Math.sqrt(1 - (2 * t) ** 2)) / 2
      : (Math.sqrt(1 - (-2 * t + 2) ** 2) + 1) / 2,
  inBack: (t) => (BACK + 1) * t * t * t - BACK * t * t,
  outBack: (t) => 1 + (BACK + 1) * (t - 1) ** 3 + BACK * (t - 1) ** 2,
  inOutBack: (t) =>
    t < 0.5
      ? ((2 * t) ** 2 * ((BACK_IO + 1) * 2 * t - BACK_IO)) / 2
      : ((2 * t - 2) ** 2 * ((BACK_IO + 1) * (t * 2 - 2) + BACK_IO) + 2) / 2,
  inElastic: (t) => {
    if (t === 0 || t === 1) return t;
    return -(2 ** (10 * t - 10)) * Math.sin((t * 10 - 10.75) * ELASTIC);
  },
  outElastic: (t) => {
    if (t === 0 || t === 1) return t;
    return 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * ELASTIC) + 1;
  },
  inOutElastic: (t) => {
    if (t === 0 || t === 1) return t;
    const wave = Math.sin((20 * t - 11.125) * ((2 * Math.PI) / 4.5));
    return t < 0.5 ? -(2 ** (20 * t - 10) * wave) / 2 : (2 ** (-20 * t + 10) * wave) / 2 + 1;
  },
  inBounce: (t) => 1 - easings.outBounce(1 - t),
  outBounce: (t) => {
    const n1 = 7.5625;
    const d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
    if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  },
  inOutBounce: (t) =>
    t < 0.5 ? (1 - easings.outBounce(1 - 2 * t)) / 2 : (1 + easings.outBounce(2 * t - 1)) / 2,
  luxury: (t) => cubicBezier(t, 0.22, 1, 0.36, 1),
  editorial: (t) => cubicBezier(t, 0.16, 1, 0.3, 1),
  snappy: (t) => cubicBezier(t, 0.2, 0.8, 0.2, 1),
  cinematic: (t) => cubicBezier(t, 0.65, 0, 0.35, 1),
  softRise: (t) => cubicBezier(t, 0.33, 1, 0.68, 1),
  hardCut: (t) => (t < 0.92 ? 0 : 1),
};

export function ease(name: EasingName, t: number): number {
  return easings[name](clamp01(t));
}

export function easeRange(name: EasingName, t: number, from: number, to: number): number {
  return from + (to - from) * ease(name, t);
}

export function reverseEase(name: EasingName): EasingFn {
  return (t) => 1 - easings[name](1 - clamp01(t));
}

export function mirrorEase(name: EasingName): EasingFn {
  return (t) => {
    const value = clamp01(t);
    return value < 0.5 ? easings[name](value * 2) / 2 : 1 - easings[name]((1 - value) * 2) / 2;
  };
}

export function delayEase(name: EasingName, delay: number): EasingFn {
  const wait = clamp01(delay);
  return (t) => {
    if (t <= wait) return 0;
    return easings[name]((t - wait) / (1 - wait));
  };
}

export function staggerEase(index: number, total: number, amount = 0.35): number {
  if (total <= 1) return 0;
  return (index / (total - 1)) * amount;
}

export function sampleEase(name: EasingName, steps = 24): number[] {
  return Array.from({ length: steps }, (_, index) => easings[name](index / (steps - 1)));
}

export const easeTokens = {
  heroReveal: 'luxury' as EasingName,
  sectionReveal: 'editorial' as EasingName,
  cardHover: 'snappy' as EasingName,
  pageLoad: 'cinematic' as EasingName,
  marquee: 'linear' as EasingName,
  count: 'outCubic' as EasingName,
  modal: 'luxury' as EasingName,
  cursor: 'outQuart' as EasingName,
};

export function describeEase(name: EasingName): string {
  const samples = sampleEase(name, 5).map((value) => value.toFixed(2));
  return `${name}: ${samples.join(' → ')}`;
}
