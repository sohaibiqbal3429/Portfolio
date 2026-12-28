import { AnimationLoop } from '../raf';
import { clearSurface, createSurface, resizeSurface, type CanvasSurface } from '../canvas/context';
import { drawAurora, drawVignette } from '../canvas/aurora';
import { drawPerspectiveGrid } from '../canvas/grid';
import { drawParticleLinks, drawParticles, spawnParticles, stepParticles, type Particle } from '../canvas/particles';
import { drawOrbits } from '../canvas/orbits';
import { spawnStars, drawStars, type Star } from '../canvas/constellation';

export type HeroSceneHandle = {
  stop: () => void;
  setPointer: (x: number, y: number) => void;
};

export function mountHeroScene(canvas: HTMLCanvasElement, reduced: boolean): HeroSceneHandle {
  const surface = createSurface(canvas);
  if (!surface) {
    return { stop: () => undefined, setPointer: () => undefined };
  }

  const pointer = { x: -9999, y: -9999 };
  let particles: Particle[] = [];
  let stars: Star[] = [];

  const layout = () => {
    const parent = canvas.parentElement;
    const width = parent?.clientWidth ?? window.innerWidth;
    const height = parent?.clientHeight ?? window.innerHeight;
    resizeSurface(surface, width, height);
    particles = spawnParticles({
      count: width < 768 ? 26 : 48,
      width,
      height,
      labels: width < 768 ? [] : ['React', 'Next.js', 'Node', 'MongoDB', 'AWS', 'TypeScript'],
      seed: 42,
    });
    stars = spawnStars(width < 768 ? 28 : 54, width, height, 9);
  };

  const paint = (time: number, dt: number) => {
    clearSurface(surface);
    drawAurora(surface.context, surface.width, surface.height, time);
    drawPerspectiveGrid(surface.context, surface.width, surface.height, time, 0.58);
    drawStars(surface.context, stars, time);
    if (!reduced) {
      stepParticles(particles, surface.width, surface.height, dt, time, pointer);
    }
    drawParticleLinks(surface.context, particles);
    drawParticles(surface.context, particles);
    if (surface.width > 900) {
      drawOrbits(surface.context, surface.width * 0.82, surface.height * 0.28, time);
    }
    drawVignette(surface.context, surface.width, surface.height);
  };

  layout();
  const observer = new ResizeObserver(layout);
  if (canvas.parentElement) observer.observe(canvas.parentElement);

  if (reduced) {
    paint(0, 0);
    return {
      stop: () => observer.disconnect(),
      setPointer: () => undefined,
    };
  }

  const loop = new AnimationLoop(paint);
  loop.start();

  return {
    stop: () => {
      loop.stop();
      observer.disconnect();
    },
    setPointer: (x, y) => {
      pointer.x = x;
      pointer.y = y;
    },
  };
}

export function heroPointerFromEvent(canvas: HTMLCanvasElement, event: MouseEvent): { x: number; y: number } {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

export function describeHeroScene(surface: CanvasSurface | null): string {
  if (!surface) return 'hero-scene:unavailable';
  return `hero-scene:${Math.round(surface.width)}x${Math.round(surface.height)}`;
}
