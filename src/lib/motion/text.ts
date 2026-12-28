export type SplitMode = 'chars' | 'words' | 'lines';

export type SplitUnit = {
  text: string;
  index: number;
  kind: SplitMode;
};

export function splitText(value: string, mode: SplitMode): SplitUnit[] {
  if (mode === 'chars') {
    return Array.from(value).map((text, index) => ({ text, index, kind: mode }));
  }
  if (mode === 'words') {
    return value.split(/(\s+)/).filter(Boolean).map((text, index) => ({ text, index, kind: mode }));
  }
  return value.split('\n').map((text, index) => ({ text, index, kind: mode }));
}

export function scrambleCharset(kind: 'code' | 'luxury' | 'signal' = 'luxury'): string {
  if (kind === 'code') return '01<>/{}[]=+-*#';
  if (kind === 'signal') return '▲▼●○■□◆◇';
  return 'SOHAIBIQBAL·—/';
}

export function scrambleFrame(target: string, progress: number, charset: string, seed = 1): string {
  const reveal = Math.floor(target.length * Math.min(1, Math.max(0, progress)));
  return Array.from(target)
    .map((char, index) => {
      if (char === ' ') return ' ';
      if (index < reveal) return char;
      const code = charset.charCodeAt((index * 13 + seed * 7 + Math.floor(progress * 40)) % charset.length);
      return String.fromCharCode(code);
    })
    .join('');
}

export function typewriterSlice(value: string, progress: number): string {
  const count = Math.round(value.length * Math.min(1, Math.max(0, progress)));
  return value.slice(0, count);
}

export function kineticDelay(index: number, total: number, base = 0.04): number {
  return index * base + (total > 12 ? index * 0.004 : 0);
}

export function wrapWords(value: string, max = 18): string[] {
  const words = value.split(' ');
  const lines: string[] = [];
  let current = '';
  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (next.length > max) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = next;
    }
  });
  if (current) lines.push(current);
  return lines;
}

export const kineticPhrases = [
  'Systems that stay calm under load.',
  'Interfaces with editorial timing.',
  'AI as a drafting partner, not a pilot.',
  'Signal School. Learn. Paper trade. Review.',
];
