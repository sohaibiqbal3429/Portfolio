import { catmullRom, clamp, lerp } from '../math';
import { canvasInks, withAlpha, luxuryPalette } from '../palette';
import { fillCircle, strokeLine } from './context';

export type Candle = {
  open: number;
  close: number;
  high: number;
  low: number;
};

export function generatePracticeSeries(count = 48, seed = 11): Candle[] {
  let price = 64250;
  const candles: Candle[] = [];
  for (let i = 0; i < count; i += 1) {
    const drift = Math.sin(i * 0.37 + seed) * 180 + Math.cos(i * 0.19) * 90;
    const open = price;
    const close = price + drift;
    const high = Math.max(open, close) + 40 + ((i * 13) % 50);
    const low = Math.min(open, close) - 35 - ((i * 7) % 40);
    candles.push({ open, close, high, low });
    price = close;
  }
  return candles;
}

export function seriesBounds(candles: Candle[]): { min: number; max: number } {
  const min = Math.min(...candles.map((candle) => candle.low));
  const max = Math.max(...candles.map((candle) => candle.high));
  return { min, max };
}

export function drawCandles(
  context: CanvasRenderingContext2D,
  candles: Candle[],
  x: number,
  y: number,
  width: number,
  height: number,
  progress: number
): void {
  const visible = Math.max(2, Math.floor(candles.length * clamp(progress, 0.08, 1)));
  const slice = candles.slice(0, visible);
  const { min, max } = seriesBounds(candles);
  const span = max - min || 1;
  const gap = width / candles.length;

  slice.forEach((candle, index) => {
    const cx = x + index * gap + gap * 0.5;
    const yHigh = y + (1 - (candle.high - min) / span) * height;
    const yLow = y + (1 - (candle.low - min) / span) * height;
    const yOpen = y + (1 - (candle.open - min) / span) * height;
    const yClose = y + (1 - (candle.close - min) / span) * height;
    const up = candle.close >= candle.open;
    const color = up ? canvasInks.candleUp : canvasInks.candleDown;
    strokeLine(context, cx, yHigh, cx, yLow, color, 1);
    const top = Math.min(yOpen, yClose);
    const body = Math.max(2, Math.abs(yClose - yOpen));
    context.fillStyle = color;
    context.fillRect(cx - gap * 0.28, top, gap * 0.56, body);
  });
}

export function drawTrendLine(
  context: CanvasRenderingContext2D,
  candles: Candle[],
  x: number,
  y: number,
  width: number,
  height: number,
  progress: number
): void {
  const { min, max } = seriesBounds(candles);
  const span = max - min || 1;
  const points = candles.map((candle, index) => ({
    x: x + (index / (candles.length - 1)) * width,
    y: y + (1 - (candle.close - min) / span) * height,
  }));

  context.beginPath();
  const last = Math.max(1, Math.floor((points.length - 1) * clamp(progress, 0, 1)));
  context.moveTo(points[0].x, points[0].y);
  for (let i = 1; i <= last; i += 1) {
    const p0 = points[Math.max(0, i - 2)];
    const p1 = points[i - 1];
    const p2 = points[i];
    const p3 = points[Math.min(points.length - 1, i + 1)];
    for (let s = 1; s <= 6; s += 1) {
      const t = s / 6;
      context.lineTo(catmullRom(t, p0.x, p1.x, p2.x, p3.x), catmullRom(t, p0.y, p1.y, p2.y, p3.y));
    }
  }
  context.strokeStyle = canvasInks.paperLine;
  context.lineWidth = 2;
  context.stroke();

  const tip = points[last];
  fillCircle(context, tip.x, tip.y, 3.4, withAlpha(luxuryPalette.paperAccent, 0.95));
}

export function drawChartGrid(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number
): void {
  context.strokeStyle = withAlpha(luxuryPalette.ivory, 0.06);
  context.lineWidth = 1;
  for (let i = 0; i <= 4; i += 1) {
    const gy = y + (height / 4) * i;
    strokeLine(context, x, gy, x + width, gy, withAlpha(luxuryPalette.ivory, 0.06));
  }
  for (let i = 0; i <= 6; i += 1) {
    const gx = x + (width / 6) * i;
    strokeLine(context, gx, y, gx, y + height, withAlpha(luxuryPalette.ivory, 0.05));
  }
}

export function interpolatePrice(candles: Candle[], t: number): number {
  const index = clamp(t, 0, 1) * (candles.length - 1);
  const i = Math.floor(index);
  const next = candles[Math.min(candles.length - 1, i + 1)];
  return lerp(candles[i].close, next.close, index - i);
}
