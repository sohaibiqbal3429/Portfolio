import { lerp } from './math';

export type Box = { x: number; y: number; w: number; h: number };

export function boxCenter(box: Box): { x: number; y: number } {
  return { x: box.x + box.w / 2, y: box.y + box.h / 2 };
}

export function inflate(box: Box, amount: number): Box {
  return {
    x: box.x - amount,
    y: box.y - amount,
    w: box.w + amount * 2,
    h: box.h + amount * 2,
  };
}

export function interpolateBox(from: Box, to: Box, t: number): Box {
  return {
    x: lerp(from.x, to.x, t),
    y: lerp(from.y, to.y, t),
    w: lerp(from.w, to.w, t),
    h: lerp(from.h, to.h, t),
  };
}

export function fitContain(srcW: number, srcH: number, dstW: number, dstH: number): Box {
  const scale = Math.min(dstW / srcW, dstH / srcH);
  const w = srcW * scale;
  const h = srcH * scale;
  return { x: (dstW - w) / 2, y: (dstH - h) / 2, w, h };
}

export function fitCover(srcW: number, srcH: number, dstW: number, dstH: number): Box {
  const scale = Math.max(dstW / srcW, dstH / srcH);
  const w = srcW * scale;
  const h = srcH * scale;
  return { x: (dstW - w) / 2, y: (dstH - h) / 2, w, h };
}

export function stack(boxes: Box[], gap: number, axis: 'x' | 'y' = 'y'): Box[] {
  let cursor = 0;
  return boxes.map((box) => {
    const next = axis === 'y' ? { ...box, y: cursor } : { ...box, x: cursor };
    cursor += (axis === 'y' ? box.h : box.w) + gap;
    return next;
  });
}

export function gridLayout(count: number, columns: number, cellW: number, cellH: number, gap: number): Box[] {
  return Array.from({ length: count }, (_, index) => {
    const col = index % columns;
    const row = Math.floor(index / columns);
    return {
      x: col * (cellW + gap),
      y: row * (cellH + gap),
      w: cellW,
      h: cellH,
    };
  });
}

export function rectFromElement(element: HTMLElement): Box {
  const rect = element.getBoundingClientRect();
  return { x: rect.left, y: rect.top, w: rect.width, h: rect.height };
}
