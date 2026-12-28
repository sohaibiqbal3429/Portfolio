import { withAlpha, luxuryPalette } from '../palette';

export function drawPerspectiveGrid(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  horizon = 0.42
): void {
  const vanishX = width * 0.5;
  const vanishY = height * horizon;
  const rows = 14;
  const cols = 18;
  const drift = (time * 18) % 40;

  context.save();
  context.strokeStyle = withAlpha(luxuryPalette.ivory, 0.07);
  context.lineWidth = 1;

  for (let i = 0; i <= cols; i += 1) {
    const x = (i / cols) * width;
    context.beginPath();
    context.moveTo(x, height);
    context.lineTo(vanishX, vanishY);
    context.stroke();
  }

  for (let i = 0; i < rows; i += 1) {
    const t = ((i * 40 + drift) % (rows * 40)) / (rows * 40);
    const y = vanishY + (height - vanishY) * t * t;
    const inset = (1 - t) * width * 0.5;
    context.beginPath();
    context.moveTo(inset, y);
    context.lineTo(width - inset, y);
    context.stroke();
  }
  context.restore();
}

export function drawDotGrid(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  gap = 28,
  time = 0
): void {
  context.fillStyle = withAlpha(luxuryPalette.amber, 0.16);
  for (let y = gap; y < height; y += gap) {
    for (let x = gap; x < width; x += gap) {
      const pulse = 0.6 + 0.4 * Math.sin(time + x * 0.01 + y * 0.01);
      context.globalAlpha = pulse;
      context.beginPath();
      context.arc(x, y, 1.1, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.globalAlpha = 1;
}
