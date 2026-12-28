import { AnimationLoop } from '../raf';
import { createSurface, resizeSurface } from '../canvas/context';
import { spawnFlowAgents, stepFlowAgents, drawFlowAgents, fadeTrails, type FlowAgent } from '../canvas/flowField';
import { withAlpha, luxuryPalette } from '../palette';

export function mountAmbientScene(canvas: HTMLCanvasElement, reduced: boolean): { stop: () => void } {
  const surface = createSurface(canvas);
  if (!surface) return { stop: () => undefined };
  let agents: FlowAgent[] = [];

  const layout = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    resizeSurface(surface, width, height);
    agents = spawnFlowAgents(reduced ? 12 : 36, width, height, 5);
  };

  const paint = (time: number) => {
    fadeTrails(surface.context, surface.width, surface.height, 0.18);
    if (!reduced) stepFlowAgents(agents, surface.width, surface.height, time * 0.6);
    drawFlowAgents(surface.context, agents, withAlpha(luxuryPalette.amber, 0.08));
  };

  layout();
  window.addEventListener('resize', layout);
  if (reduced) {
    paint(0);
    return {
      stop: () => window.removeEventListener('resize', layout),
    };
  }
  const loop = new AnimationLoop((time) => paint(time));
  loop.start();
  return {
    stop: () => {
      loop.stop();
      window.removeEventListener('resize', layout);
    },
  };
}
