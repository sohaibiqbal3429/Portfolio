export type Rgba = { r: number; g: number; b: number; a: number };

export const luxuryPalette = {
  ink: '#f3f6f4',
  inkSoft: '#e7eeeb',
  charcoal: '#dce6e2',
  ivory: '#17302a',
  muted: '#5b6e69',
  amber: '#1f8f74',
  amberDeep: '#176f5a',
  gold: '#3aa88a',
  copper: '#c4784a',
  cream: '#ffffff',
  signal: '#1f8f74',
  paper: '#10211d',
  paperAccent: '#3dbe9a',
  paperWarm: '#f0b35b',
};

export function hexToRgb(hex: string): Rgba {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = Number.parseInt(full, 16);
  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255,
    a: 1,
  };
}

export function rgba({ r, g, b, a }: Rgba): string {
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${a})`;
}

export function withAlpha(hex: string, alpha: number): string {
  const color = hexToRgb(hex);
  return rgba({ ...color, a: alpha });
}

export function mixHex(from: string, to: string, t: number): string {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  return rgba({
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
    a: 1,
  });
}

export const canvasInks = {
  node: withAlpha(luxuryPalette.ivory, 0.45),
  nodeHot: withAlpha(luxuryPalette.amber, 0.95),
  link: withAlpha(luxuryPalette.amber, 0.28),
  glow: withAlpha(luxuryPalette.amber, 0.16),
  grid: withAlpha(luxuryPalette.ivory, 0.08),
  candleUp: withAlpha(luxuryPalette.paperAccent, 0.92),
  candleDown: withAlpha('#f87171', 0.88),
  paperLine: withAlpha(luxuryPalette.paperAccent, 0.7),
};

export const sectionWashes = [
  { id: 'home', from: withAlpha(luxuryPalette.amber, 0.12), to: withAlpha(luxuryPalette.ink, 0) },
  { id: 'flagship', from: withAlpha(luxuryPalette.signal, 0.1), to: withAlpha(luxuryPalette.ink, 0) },
  { id: 'ai', from: withAlpha(luxuryPalette.gold, 0.12), to: withAlpha(luxuryPalette.ink, 0) },
  { id: 'projects', from: withAlpha(luxuryPalette.amberDeep, 0.1), to: withAlpha(luxuryPalette.ink, 0) },
];
