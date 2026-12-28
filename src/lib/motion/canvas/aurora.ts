import { warpedFbm } from '../noise';
import { withAlpha, luxuryPalette } from '../palette';

export function drawAurora(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number
): void {
  const bands = 5;
  for (let band = 0; band < bands; band += 1) {
    context.beginPath();
    for (let x = 0; x <= width; x += 8) {
      const n = warpedFbm(x * 0.003, band * 0.35, time * 0.15 + band);
      const y = height * (0.18 + band * 0.08) + n * 70;
      if (x === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.strokeStyle = withAlpha(band % 2 === 0 ? luxuryPalette.amber : luxuryPalette.gold, 0.08 + band * 0.02);
    context.lineWidth = 18 - band * 2;
    context.stroke();
  }
}

export function drawVignette(context: CanvasRenderingContext2D, width: number, height: number): void {
  const gradient = context.createRadialGradient(
    width * 0.5,
    height * 0.42,
    Math.min(width, height) * 0.2,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.72
  );
  gradient.addColorStop(0, 'rgba(243,246,244,0)');
  gradient.addColorStop(1, 'rgba(243,246,244,0.72)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
}
