import { clamp01 } from './math';
import { ease, type EasingName } from './easing';

export type Tween = {
  id: string;
  from: number;
  to: number;
  duration: number;
  delay: number;
  elapsed: number;
  easing: EasingName;
  value: number;
  done: boolean;
};

export type TimelineEvent = {
  at: number;
  id: string;
};

export function createTween(
  id: string,
  from: number,
  to: number,
  duration: number,
  easing: EasingName = 'luxury',
  delay = 0
): Tween {
  return {
    id,
    from,
    to,
    duration: Math.max(0.0001, duration),
    delay,
    elapsed: 0,
    easing,
    value: from,
    done: false,
  };
}

export function stepTween(tween: Tween, dt: number): Tween {
  if (tween.done) return tween;
  const elapsed = tween.elapsed + dt;
  if (elapsed < tween.delay) {
    return { ...tween, elapsed, value: tween.from };
  }
  const local = clamp01((elapsed - tween.delay) / tween.duration);
  const value = tween.from + (tween.to - tween.from) * ease(tween.easing, local);
  return {
    ...tween,
    elapsed,
    value,
    done: local >= 1,
  };
}

export class Timeline {
  tweens: Tween[] = [];
  events: TimelineEvent[] = [];
  time = 0;
  playing = false;

  add(tween: Tween): this {
    this.tweens.push(tween);
    return this;
  }

  mark(at: number, id: string): this {
    this.events.push({ at, id });
    return this;
  }

  play(): void {
    this.playing = true;
  }

  pause(): void {
    this.playing = false;
  }

  reset(): void {
    this.time = 0;
    this.tweens = this.tweens.map((tween) => ({
      ...tween,
      elapsed: 0,
      value: tween.from,
      done: false,
    }));
  }

  tick(dt: number): Record<string, number> {
    if (this.playing) this.time += dt;
    this.tweens = this.tweens.map((tween) => stepTween(tween, this.playing ? dt : 0));
    const values: Record<string, number> = {};
    this.tweens.forEach((tween) => {
      values[tween.id] = tween.value;
    });
    return values;
  }

  value(id: string, fallback = 0): number {
    return this.tweens.find((tween) => tween.id === id)?.value ?? fallback;
  }

  complete(): boolean {
    return this.tweens.every((tween) => tween.done);
  }
}

export function sequence(
  ids: string[],
  duration: number,
  stagger: number,
  from = 0,
  to = 1
): Tween[] {
  return ids.map((id, index) => createTween(id, from, to, duration, 'editorial', index * stagger));
}

export function parallel(ids: string[], duration: number, from = 0, to = 1): Tween[] {
  return ids.map((id) => createTween(id, from, to, duration, 'luxury'));
}
