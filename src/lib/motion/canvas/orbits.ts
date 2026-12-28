import { polar, TAU } from '../math';
import { fillCircle, strokeLine } from './context';
import { withAlpha, luxuryPalette } from '../palette';

export type OrbitRing = {
  radius: number;
  speed: number;
  tilt: number;
  dots: number;
  phase: number;
};

export function defaultOrbits(): OrbitRing[] {
  return [
    { radius: 62, speed: 0.35, tilt: 0.4, dots: 3, phase: 0.2 },
    { radius: 96, speed: -0.22, tilt: -0.55, dots: 4, phase: 1.1 },
    { radius: 132, speed: 0.16, tilt: 0.18, dots: 5, phase: 2.4 },
  ];
}

export function drawOrbits(
  context: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  time: number,
  rings: OrbitRing[] = defaultOrbits()
): void {
  rings.forEach((ring) => {
    context.save();
    context.translate(cx, cy);
    context.rotate(ring.tilt);
    context.beginPath();
    context.ellipse(0, 0, ring.radius, ring.radius * 0.38, 0, 0, TAU);
    context.strokeStyle = withAlpha(luxuryPalette.amber, 0.28);
    context.lineWidth = 1;
    context.stroke();

    for (let i = 0; i < ring.dots; i += 1) {
      const angle = ring.phase + time * ring.speed + (i / ring.dots) * TAU;
      const point = polar(ring.radius, angle);
      const y = Math.sin(angle) * ring.radius * 0.38;
      fillCircle(context, point.x, y, i === 0 ? 3.2 : 2.1, withAlpha(luxuryPalette.gold, 0.9));
    }
    context.restore();
  });

  fillCircle(context, cx, cy, 7, withAlpha(luxuryPalette.amber, 0.95));
  strokeLine(context, cx - 18, cy, cx + 18, cy, withAlpha(luxuryPalette.ivory, 0.18));
  strokeLine(context, cx, cy - 18, cx, cy + 18, withAlpha(luxuryPalette.ivory, 0.18));
}

export function orbitPoint(cx: number, cy: number, ring: OrbitRing, time: number, index: number): { x: number; y: number } {
  const angle = ring.phase + time * ring.speed + (index / ring.dots) * TAU;
  const point = polar(ring.radius, angle);
  return { x: cx + point.x, y: cy + Math.sin(angle) * ring.radius * 0.38 };
}
