import { hash21, lerp, smoothstep } from './noise-helpers';

function fadeLocal(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function grad(hash: number, x: number, y: number): number {
  const h = hash * 4;
  const u = h < 2 ? x : y;
  const v = h < 2 ? y : x;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
}

export function valueNoise(x: number, y: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const u = fadeLocal(fx);
  const v = fadeLocal(fy);
  const n00 = hash21(x0, y0);
  const n10 = hash21(x0 + 1, y0);
  const n01 = hash21(x0, y0 + 1);
  const n11 = hash21(x0 + 1, y0 + 1);
  return lerp(lerp(n00, n10, u), lerp(n01, n11, v), v);
}

export function perlin2(x: number, y: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const u = fadeLocal(fx);
  const v = fadeLocal(fy);
  const n00 = grad(hash21(x0, y0), fx, fy);
  const n10 = grad(hash21(x0 + 1, y0), fx - 1, fy);
  const n01 = grad(hash21(x0, y0 + 1), fx, fy - 1);
  const n11 = grad(hash21(x0 + 1, y0 + 1), fx - 1, fy - 1);
  return lerp(lerp(n00, n10, u), lerp(n01, n11, v), v);
}

export function fbm(x: number, y: number, octaves = 5, lacunarity = 2, gain = 0.5): number {
  let amplitude = 0.5;
  let frequency = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < octaves; i += 1) {
    sum += perlin2(x * frequency, y * frequency) * amplitude;
    norm += amplitude;
    amplitude *= gain;
    frequency *= lacunarity;
  }
  return sum / (norm || 1);
}

export function turbulence(x: number, y: number, octaves = 5): number {
  let amplitude = 0.5;
  let frequency = 1;
  let sum = 0;
  for (let i = 0; i < octaves; i += 1) {
    sum += Math.abs(perlin2(x * frequency, y * frequency)) * amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return sum;
}

export function ridge(x: number, y: number, octaves = 4): number {
  let amplitude = 0.5;
  let frequency = 1;
  let sum = 0;
  let weight = 1;
  for (let i = 0; i < octaves; i += 1) {
    const n = 1 - Math.abs(perlin2(x * frequency, y * frequency));
    const ridgeValue = n * n * weight;
    weight = Math.min(1, Math.max(0, ridgeValue * 2));
    sum += ridgeValue * amplitude;
    amplitude *= 0.5;
    frequency *= 2.1;
  }
  return sum;
}

export function domainWarp(x: number, y: number, time: number, strength = 0.35): { x: number; y: number } {
  const wx = fbm(x + time * 0.07, y, 3);
  const wy = fbm(x + 5.2, y + time * 0.05, 3);
  return {
    x: x + wx * strength,
    y: y + wy * strength,
  };
}

export function curl(x: number, y: number, time: number): { x: number; y: number } {
  const eps = 0.012;
  const n1 = fbm(x, y + eps + time * 0.03, 3);
  const n2 = fbm(x, y - eps + time * 0.03, 3);
  const n3 = fbm(x + eps, y + time * 0.03, 3);
  const n4 = fbm(x - eps, y + time * 0.03, 3);
  return {
    x: (n1 - n2) / (2 * eps),
    y: -(n3 - n4) / (2 * eps),
  };
}

export function flowAngle(x: number, y: number, time: number): number {
  const warped = domainWarp(x, y, time, 0.45);
  return fbm(warped.x, warped.y, 4) * Math.PI * 2;
}

export function noiseLoop(time: number, radius = 1): { x: number; y: number } {
  return {
    x: Math.cos(time) * radius,
    y: Math.sin(time) * radius,
  };
}

export function animatedNoise(x: number, y: number, time: number): number {
  const loop = noiseLoop(time);
  return fbm(x + loop.x, y + loop.y, 4);
}

export function cellular(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  let minDist = 1;
  for (let oy = -1; oy <= 1; oy += 1) {
    for (let ox = -1; ox <= 1; ox += 1) {
      const cx = xi + ox;
      const cy = yi + oy;
      const px = cx + hash21(cx, cy);
      const py = cy + hash21(cx + 13.1, cy + 7.7);
      const dx = px - x;
      const dy = py - y;
      minDist = Math.min(minDist, dx * dx + dy * dy);
    }
  }
  return Math.sqrt(minDist);
}

export function warpedFbm(x: number, y: number, time: number): number {
  const warp = domainWarp(x, y, time, 0.55);
  return fbm(warp.x, warp.y, 5);
}

export function bandNoise(x: number, y: number, bands = 6): number {
  const n = fbm(x, y, 4);
  return Math.floor((n * 0.5 + 0.5) * bands) / bands;
}

export function ridgeBand(x: number, y: number): number {
  return smoothstep(0.35, 0.75, ridge(x, y, 4));
}

export { hash21, lerp, smoothstep };
