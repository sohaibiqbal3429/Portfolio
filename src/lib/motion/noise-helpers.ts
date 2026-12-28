export { hash21, lerp, smoothstep } from './math';

export function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
