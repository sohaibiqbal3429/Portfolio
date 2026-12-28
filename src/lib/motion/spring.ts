import { clamp } from './math';

export type SpringConfig = {
  stiffness: number;
  damping: number;
  mass: number;
  precision?: number;
};

export type SpringState = {
  value: number;
  velocity: number;
  target: number;
};

export const springPresets = {
  gentle: { stiffness: 120, damping: 18, mass: 1 },
  snappy: { stiffness: 280, damping: 22, mass: 0.7 },
  magnetic: { stiffness: 220, damping: 18, mass: 0.4 },
  cursor: { stiffness: 180, damping: 20, mass: 0.45 },
  card: { stiffness: 160, damping: 16, mass: 0.8 },
  modal: { stiffness: 190, damping: 24, mass: 0.9 },
  luxury: { stiffness: 90, damping: 16, mass: 1.1 },
} as const satisfies Record<string, SpringConfig>;

export function createSpring(value = 0, target = value): SpringState {
  return { value, velocity: 0, target };
}

export function stepSpring(state: SpringState, dt: number, config: SpringConfig): SpringState {
  const precision = config.precision ?? 0.001;
  const force = -config.stiffness * (state.value - state.target);
  const damper = -config.damping * state.velocity;
  const acceleration = (force + damper) / Math.max(config.mass, 0.0001);
  const velocity = state.velocity + acceleration * dt;
  const value = state.value + velocity * dt;
  const settled =
    Math.abs(velocity) < precision && Math.abs(value - state.target) < precision;
  return {
    value: settled ? state.target : value,
    velocity: settled ? 0 : velocity,
    target: state.target,
  };
}

export function setSpringTarget(state: SpringState, target: number): SpringState {
  return { ...state, target };
}

export function springSettled(state: SpringState, precision = 0.001): boolean {
  return Math.abs(state.velocity) < precision && Math.abs(state.value - state.target) < precision;
}

export function integrateSpring(
  current: number,
  velocity: number,
  target: number,
  dt: number,
  config: SpringConfig
): { value: number; velocity: number } {
  const next = stepSpring({ value: current, velocity, target }, dt, config);
  return { value: next.value, velocity: next.velocity };
}

export class Spring1D {
  state: SpringState;
  config: SpringConfig;

  constructor(value = 0, config: SpringConfig = springPresets.gentle) {
    this.state = createSpring(value);
    this.config = config;
  }

  setTarget(target: number): void {
    this.state = setSpringTarget(this.state, target);
  }

  setValue(value: number): void {
    this.state = { value, velocity: 0, target: value };
  }

  tick(dt: number): number {
    this.state = stepSpring(this.state, clamp(dt, 0, 0.05), this.config);
    return this.state.value;
  }

  get value(): number {
    return this.state.value;
  }
}

export class Spring2D {
  x: Spring1D;
  y: Spring1D;

  constructor(x = 0, y = 0, config: SpringConfig = springPresets.magnetic) {
    this.x = new Spring1D(x, config);
    this.y = new Spring1D(y, config);
  }

  setTarget(x: number, y: number): void {
    this.x.setTarget(x);
    this.y.setTarget(y);
  }

  tick(dt: number): { x: number; y: number } {
    return { x: this.x.tick(dt), y: this.y.tick(dt) };
  }
}

export function followPointer(
  current: { x: number; y: number },
  pointer: { x: number; y: number },
  amount: number
): { x: number; y: number } {
  return {
    x: current.x + (pointer.x - current.x) * amount,
    y: current.y + (pointer.y - current.y) * amount,
  };
}
