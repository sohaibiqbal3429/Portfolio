import { AnimationLoop } from '../raf';
import { clearSurface, createSurface, resizeSurface, roundedRect } from '../canvas/context';
import { drawCandles, drawChartGrid, drawTrendLine, generatePracticeSeries } from '../canvas/chart';
import { withAlpha, luxuryPalette } from '../palette';
import { clamp01 } from '../math';

export function mountFlagshipScene(canvas: HTMLCanvasElement, reduced: boolean): { stop: () => void } {
  const surface = createSurface(canvas);
  if (!surface) return { stop: () => undefined };
  const candles = generatePracticeSeries(52, 19);

  const layout = () => {
    const parent = canvas.parentElement;
    const width = Math.max(1, parent?.clientWidth ?? 640);
    const height = Math.max(1, parent?.clientHeight ?? 360);
    if (width === surface.width && height === surface.height) return;
    resizeSurface(surface, width, height);
  };

  const paint = (time: number) => {
    const { context, width, height } = surface;
    clearSurface(surface, '#10211d');
    roundedRect(context, 0, 0, width, height, 24);
    context.save();
    context.clip();

    context.fillStyle = withAlpha(luxuryPalette.paperAccent, 0.08);
    context.fillRect(0, 0, width, 42);
    context.fillStyle = withAlpha(luxuryPalette.cream, 0.86);
    context.font = '12px Outfit, sans-serif';
    context.fillText('BTC / USDT  ·  15m practice view', 18, 26);
    context.fillStyle = withAlpha(luxuryPalette.paperAccent, 0.95);
    context.fillText('PAPER MODE', width - 108, 26);

    const pad = 24;
    const chartY = 58;
    const chartH = height - 92;
    drawChartGrid(context, pad, chartY, width - pad * 2, chartH);
    const progress = reduced ? 1 : clamp01((Math.sin(time * 0.35) + 1) * 0.18 + ((time * 0.12) % 1) * 0.82);
    drawCandles(context, candles, pad, chartY, width - pad * 2, chartH, progress);
    drawTrendLine(context, candles, pad, chartY, width - pad * 2, chartH, progress);

    context.fillStyle = withAlpha(luxuryPalette.cream, 0.62);
    context.fillText('Example only  ·  Past tests are not promises', pad, height - 16);
    context.restore();
  };

  layout();
  const observer = new ResizeObserver(layout);
  if (canvas.parentElement) observer.observe(canvas.parentElement);

  if (reduced) {
    paint(0);
    return { stop: () => observer.disconnect() };
  }

  const loop = new AnimationLoop((time) => paint(time));
  loop.start();
  return {
    stop: () => {
      loop.stop();
      observer.disconnect();
    },
  };
}
