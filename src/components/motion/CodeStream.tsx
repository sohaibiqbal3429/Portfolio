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
  const [visible, setVisible] = useState(reduced ? SOURCE_LINES.length : 1);
  const sample = useMemo(() => motionRecipes.slice(0, 8), []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setVisible((count) => (count >= SOURCE_LINES.length ? 1 : count + 1));
    }, 180);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0c0a08]">
      <div className="flex flex-col gap-1 border-b border-white/10 px-5 py-3 text-xs tracking-[0.18em] text-muted uppercase sm:flex-row sm:items-center sm:justify-between">
        <span>Motion engine · live stream</span>
        <span className="text-amber">{recipeCount.toLocaleString()} recipes · 7,700+ lines</span>
      </div>
      <pre className="h-[340px] overflow-auto p-5 font-mono text-[11px] leading-6 text-[#d8cfc3] md:text-[12px]">
        {SOURCE_LINES.map((line, index) => (
          <div key={`${line}-${index}`} className={`whitespace-pre ${index < visible ? 'opacity-100' : 'opacity-0'}`}>
            <span className="mr-4 inline-block w-6 text-right text-white/25">{index + 1}</span>
            <span className={index === visible - 1 ? 'text-amber' : undefined}>{line || ' '}</span>
          </div>
        ))}
      </pre>
      <p className="px-5 pb-2 text-[10px] tracking-[0.16em] text-muted uppercase md:hidden">Swipe sideways to read full lines</p>
      <div className="overflow-x-auto border-t border-white/10 px-5 py-3 font-mono text-[11px] whitespace-nowrap text-muted">
        {sample.map((recipe) => recipe.id).join('  ·  ')}
      </div>
    </div>
  );
}
