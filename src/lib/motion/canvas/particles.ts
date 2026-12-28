import { clamp, damp, distance, seeded } from '../math';
import { curl } from '../noise';
import { fillCircle, strokeLine } from './context';
import { canvasInks } from '../palette';

export type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hueShift: number;
  label?: string;
};

export type ParticleFieldOptions = {
  count: number;
  width: number;
  height: number;
  seed?: number;
  labels?: string[];
  speed?: number;
};

export function spawnParticles(options: ParticleFieldOptions): Particle[] {
  const random = seeded(options.seed ?? 42);
  const labels = options.labels ?? [];
  return Array.from({ length: options.count }, (_, index) => ({
    x: random() * options.width,
    y: random() * options.height,
    vx: (random() - 0.5) * (options.speed ?? 0.35),
    vy: (random() - 0.5) * (options.speed ?? 0.35),
    life: random(),
    maxLife: 0.6 + random() * 0.8,
    size: index < labels.length ? 2.6 : 1.2 + random() * 1.1,
    hueShift: random(),
    label: labels[index],
  }));
}

export function stepParticles(
  particles: Particle[],
  width: number,
  height: number,
  dt: number,
  time: number,
  pointer: { x: number; y: number }
): void {
  for (const particle of particles) {
    const flow = curl(particle.x * 0.004, particle.y * 0.004, time);
    particle.vx += flow.x * 0.015;
    particle.vy += flow.y * 0.015;

    const dx = pointer.x - particle.x;
    const dy = pointer.y - particle.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 170 && dist > 0.001) {
      particle.vx -= (dx / dist) * 0.08;
      particle.vy -= (dy / dist) * 0.08;
    }

    particle.vx = damp(particle.vx, 0, 0.35, dt);
    particle.vy = damp(particle.vy, 0, 0.35, dt);
    particle.x += particle.vx * dt * 60;
    particle.y += particle.vy * dt * 60;
    particle.life += dt * 0.25;

    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;
    if (particle.y < -20) particle.y = height + 20;
    if (particle.y > height + 20) particle.y = -20;
    particle.vx = clamp(particle.vx, -1.8, 1.8);
    particle.vy = clamp(particle.vy, -1.8, 1.8);
  }
}

export function drawParticleLinks(
  context: CanvasRenderingContext2D,
  particles: Particle[],
  maxDistance = 148
): void {
  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const a = particles[i];
      const b = particles[j];
      const dist = distance(a.x, a.y, b.x, b.y);
      if (dist < maxDistance) {
        const alpha = (1 - dist / maxDistance) * 0.28;
        strokeLine(context, a.x, a.y, b.x, b.y, `rgba(224,161,90,${alpha})`, 1);
      }
    }
  }
}

export function drawParticles(context: CanvasRenderingContext2D, particles: Particle[]): void {
  for (const particle of particles) {
    fillCircle(
      context,
      particle.x,
      particle.y,
      particle.size,
      particle.label ? canvasInks.nodeHot : canvasInks.node
    );
    if (particle.label) {
      context.fillStyle = 'rgba(243,238,230,0.62)';
      context.font = '11px Outfit, sans-serif';
      context.fillText(particle.label, particle.x + 8, particle.y - 8);
    }
  }
}

export function recycleParticle(particle: Particle, width: number, height: number, random: () => number): void {
  particle.x = random() * width;
  particle.y = height + 8;
  particle.life = 0;
}
