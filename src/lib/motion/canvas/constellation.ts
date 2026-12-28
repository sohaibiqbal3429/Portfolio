import { seeded } from '../math';
import { fillCircle, strokeLine } from './context';
import { withAlpha, luxuryPalette } from '../palette';

export type Star = {
  x: number;
  y: number;
  size: number;
  twinkle: number;
};

export function spawnStars(count: number, width: number, height: number, seed = 21): Star[] {
  const random = seeded(seed);
  return Array.from({ length: count }, () => ({
    x: random() * width,
    y: random() * height,
    size: 0.6 + random() * 1.6,
    twinkle: random() * Math.PI * 2,
  }));
}

export function drawStars(context: CanvasRenderingContext2D, stars: Star[], time: number): void {
  for (const star of stars) {
    const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 1.4 + star.twinkle));
    fillCircle(context, star.x, star.y, star.size, withAlpha(luxuryPalette.ivory, alpha));
  }
}

export function drawConstellation(
  context: CanvasRenderingContext2D,
  stars: Star[],
  links: Array<[number, number]>
): void {
  links.forEach(([a, b]) => {
    const start = stars[a];
    const end = stars[b];
    if (!start || !end) return;
    strokeLine(context, start.x, start.y, end.x, end.y, withAlpha(luxuryPalette.amber, 0.18), 1);
  });
}

export const identityLinks: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 4],
  [2, 5],
];
