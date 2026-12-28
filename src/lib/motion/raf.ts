export type FrameHandler = (time: number, dt: number) => void;

export class AnimationLoop {
  private running = false;
  private frame = 0;
  private last = 0;
  private handler: FrameHandler;

  constructor(handler: FrameHandler) {
    this.handler = handler;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const tick = (now: number) => {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.handler(now / 1000, dt);
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frame);
  }

  get active(): boolean {
    return this.running;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function onceVisible(
  element: Element,
  onVisible: () => void,
  options?: IntersectionObserverInit
): () => void {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        onVisible();
        observer.disconnect();
      }
    });
  }, options ?? { threshold: 0.2 });
  observer.observe(element);
  return () => observer.disconnect();
}
