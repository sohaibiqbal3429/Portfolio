import { AnimationLoop } from '../raf';
import { clearSurface, createSurface, resizeSurface } from '../canvas/context';
import { spawnFlowAgents, stepFlowAgents, drawFlowAgents, fadeTrails, type FlowAgent } from '../canvas/flowField';
import { drawDotGrid } from '../canvas/grid';
import { withAlpha, luxuryPalette } from '../palette';

export function mountAiScene(canvas: HTMLCanvasElement, reduced: boolean): { stop: () => void } {
  const surface = createSurface(canvas);
  if (!surface) return { stop: () => undefined };
  let agents: FlowAgent[] = [];

  const layout = () => {
    const parent = canvas.parentElement;
    const width = parent?.clientWidth ?? 640;
    const height = parent?.clientHeight ?? 280;
    resizeSurface(surface, width, height);
    agents = spawnFlowAgents(width < 768 ? 40 : 80, width, height, 33);
    surface.context.fillStyle = '#f3f6f4';
    surface.context.fillRect(0, 0, width, height);
  };

  const paint = (time: number) => {
    fadeTrails(surface.context, surface.width, surface.height, reduced ? 1 : 0.12);
    drawDotGrid(surface.context, surface.width, surface.height, 32, time);
    if (!reduced) stepFlowAgents(agents, surface.width, surface.height, time);
    drawFlowAgents(surface.context, agents, withAlpha(luxuryPalette.gold, 0.22));
    surface.context.fillStyle = withAlpha(luxuryPalette.ivory, 0.28);
    surface.context.font = '11px Outfit, sans-serif';
    surface.context.fillText('direction field', 16, 22);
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

export function paintAiIdle(canvas: HTMLCanvasElement): void {
  const surface = createSurface(canvas);
  if (!surface) return;
  clearSurface(surface, '#f3f6f4');
}
