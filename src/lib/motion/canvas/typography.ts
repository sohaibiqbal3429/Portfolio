import { scrambleFrame, scrambleCharset } from '../text';
import { withAlpha, luxuryPalette } from '../palette';

export function drawScrambleTitle(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  progress: number,
  size = 48
): void {
  const frame = scrambleFrame(text, progress, scrambleCharset('luxury'), 3);
  context.font = `500 ${size}px Fraunces, Georgia, serif`;
  context.fillStyle = withAlpha(luxuryPalette.ivory, 0.92);
  context.fillText(frame, x, y);
}

export function drawKicker(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number
): void {
  context.font = '600 11px Outfit, sans-serif';
  context.fillStyle = withAlpha(luxuryPalette.amber, 0.9);
  context.fillText(text.toUpperCase(), x, y);
}

export function measureLine(context: CanvasRenderingContext2D, text: string): number {
  return context.measureText(text).width;
}

export function drawMonoBlock(
  context: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  y: number,
  lineHeight = 18
): void {
  context.font = '12px ui-monospace, SFMono-Regular, Menlo, monospace';
  lines.forEach((line, index) => {
    context.fillStyle = index === lines.length - 1 ? withAlpha(luxuryPalette.gold, 0.95) : withAlpha(luxuryPalette.ivory, 0.7);
    context.fillText(line, x, y + index * lineHeight);
  });
}

export const terminalFrames = [
  'brief.outcome = "ship Signal School"',
  'plan.slices = ["lessons", "risk", "journal"]',
  'agent.draft(curriculum, ui, auth)',
  'review.reject(guesses)',
  'verify.browser(flows)',
  'ship.owner = "Sohaib"',
];
