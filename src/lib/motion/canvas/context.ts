export type CanvasSurface = {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  ratio: number;
};

export function createSurface(canvas: HTMLCanvasElement): CanvasSurface | null {
  const context = canvas.getContext('2d');
  if (!context) return null;
  return {
    canvas,
    context,
    width: 0,
    height: 0,
    ratio: 1,
  };
}

export function resizeSurface(surface: CanvasSurface, width: number, height: number): void {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  surface.width = width;
  surface.height = height;
  surface.ratio = ratio;
  surface.canvas.width = Math.max(1, Math.floor(width * ratio));
  surface.canvas.height = Math.max(1, Math.floor(height * ratio));
  surface.canvas.style.width = `${width}px`;
  surface.canvas.style.height = `${height}px`;
  surface.context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

export function clearSurface(surface: CanvasSurface, fill?: string): void {
  const { context, width, height } = surface;
  context.clearRect(0, 0, width, height);
  if (fill) {
    context.fillStyle = fill;
    context.fillRect(0, 0, width, height);
  }
}

export function withSave(context: CanvasRenderingContext2D, draw: () => void): void {
  context.save();
  draw();
  context.restore();
}

export function strokeLine(
  context: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 1
): void {
  context.strokeStyle = color;
  context.lineWidth = width;
  context.beginPath();
  context.moveTo(x1, y1);
  context.lineTo(x2, y2);
  context.stroke();
}

export function fillCircle(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string
): void {
  context.fillStyle = color;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

export function glowCircle(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  blur = 18
): void {
  context.save();
  context.shadowColor = color;
  context.shadowBlur = blur;
  fillCircle(context, x, y, radius, color);
  context.restore();
}

export function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): void {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

export function verticalFade(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  top: string,
  bottom: string
): void {
  const gradient = context.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, top);
  gradient.addColorStop(1, bottom);
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
}

export function radialGlow(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  inner: string,
  outer: string
): void {
  const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(1, outer);
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

export function dashedLine(
  context: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  dash: number[] = [6, 8]
): void {
  context.save();
  context.setLineDash(dash);
  strokeLine(context, x1, y1, x2, y2, color, 1);
  context.restore();
}
