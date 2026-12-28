'use client';

import { useEffect, useMemo, useState } from 'react';
import { motionRecipes, recipeCount } from '@/lib/motion/recipes';
import { useReducedMotion } from '@/hooks/useAnimation';

const SOURCE_LINES = [
  "import { mountHeroScene } from '@/lib/motion/choreography/heroScene';",
  "import { mountFlagshipScene } from '@/lib/motion/choreography/flagshipScene';",
  "import { sampleScene } from '@/lib/motion/recipes';",
  '',
  'export function bootStudioMotion(reduced: boolean) {',
  '  const hero = sampleScene("hero", reduced ? 1 : 0);',
  '  const flagship = sampleScene("flagship", reduced ? 1 : 0);',
  '  const ai = sampleScene("ai", reduced ? 1 : 0);',
  '  return { hero, flagship, ai, recipes: recipeCount };',
  '}',
  '',
  'function paintPracticeChart(progress: number) {',
  '  drawChartGrid(context, pad, chartY, width, height);',
  '  drawCandles(context, candles, pad, chartY, width, height, progress);',
  '  drawTrendLine(context, candles, pad, chartY, width, height, progress);',
  '}',
  '',
  'function directAiLoop(step: number) {',
  '  brief.take(outcome, constraints, acceptance);',
  '  plan.split(["architecture", "data", "ui", "risk"]);',
  '  agent.draft(contextFiles);',
  '  review.reject(guesses);',
  '  verify.browser(flows);',
  '  ship.owner = "Sohaib";',
  '}',
];

export default function CodeStream() {
  const reduced = useReducedMotion();
  const [streamed, setStreamed] = useState(1);
  const visible = reduced ? SOURCE_LINES.length : streamed;
  const recipes = useMemo(() => motionRecipes.slice(0, 12).map((recipe) => recipe.id), []);
  const ticker = useMemo(() => [...recipes, ...recipes], [recipes]);
  const complete = visible >= SOURCE_LINES.length;
  const progress = visible / SOURCE_LINES.length;

  useEffect(() => {
    if (reduced || complete) return;

    const id = window.setInterval(() => {
      setStreamed((count) => Math.min(SOURCE_LINES.length, count + 1));
    }, 160);

    return () => window.clearInterval(id);
  }, [complete, reduced]);

  return (
    <article className="code-stream flex w-full min-w-0 max-w-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface">
      <header className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-[11px] tracking-[0.18em] text-muted uppercase">
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full bg-amber ${complete || reduced ? 'opacity-70' : 'code-stream-live'}`}
            aria-hidden="true"
          />
          Motion engine · live stream
        </p>
        <p className="text-[11px] tracking-[0.14em] text-amber uppercase">
          {recipeCount.toLocaleString()} recipes · 7,700+ lines
        </p>
      </header>

      <div className="h-px bg-line" aria-hidden="true" />
      <div className="h-0.5 bg-charcoal" aria-hidden="true">
        <div className="h-full bg-amber transition-[width] duration-200 ease-out" style={{ width: `${progress * 100}%` }} />
      </div>

      <div
        role="region"
        aria-label="Motion engine source"
        className="code-stream-pane min-w-0 overflow-hidden px-4 py-4 font-mono text-[11px] leading-6 text-foreground/80 outline-none focus-visible:ring-2 focus-visible:ring-amber/40 focus-visible:ring-inset md:px-5 md:text-[12px]"
      >
        {SOURCE_LINES.slice(0, visible).map((line, index) => {
          const lineNumber = index + 1;
          const active = !complete && lineNumber === visible;
          return (
            <div
              key={`${lineNumber}-${line}`}
              data-line={lineNumber}
              className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3"
            >
              <span className="text-right text-foreground/30 select-none">{lineNumber}</span>
              <span className={`code-stream-line min-w-0 whitespace-pre-wrap break-words ${active ? 'text-amber' : ''}`}>
                {line || ' '}
                {active ? <span className="code-stream-caret" aria-hidden="true" /> : null}
              </span>
            </div>
          );
        })}
      </div>

      <div className="code-stream-ticker" aria-hidden="true">
        <div className={`code-stream-ticker-track ${reduced ? 'code-stream-ticker-static' : ''}`}>
          {(reduced ? recipes : ticker).map((id, index) => (
            <span key={`${id}-${index}`} className="shrink-0">
              {index > 0 ? <span className="mr-3 text-foreground/25">·</span> : null}
              {id}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">Sample recipes: {recipes.join(', ')}</p>
    </article>
  );
}
