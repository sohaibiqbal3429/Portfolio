export type SequenceBeat = {
  id: string;
  at: number;
  duration: number;
  label: string;
  detail: string;
};

export const preloaderBeats: SequenceBeat[] = [
  { id: 'boot', at: 0, duration: 0.35, label: 'Boot', detail: 'Preparing the studio surface' },
  { id: 'type', at: 0.3, duration: 0.45, label: 'Type', detail: 'Setting editorial rhythm' },
  { id: 'motion', at: 0.7, duration: 0.5, label: 'Motion', detail: 'Warming the animation engine' },
  { id: 'ready', at: 1.15, duration: 0.35, label: 'Ready', detail: 'Muhammad Sohaib Iqbal' },
];

export const aiWorkflowBeats: SequenceBeat[] = [
  {
    id: 'brief',
    at: 0,
    duration: 1,
    label: 'Take the brief',
    detail: 'Sohaib starts with the outcome, constraints, users, and what “done” means. AI does not get a vague prompt.',
  },
  {
    id: 'split',
    at: 1,
    duration: 1,
    label: 'Split the work',
    detail: 'He breaks the job into architecture, data, UI, and risk. Each slice has acceptance checks before any code is trusted.',
  },
  {
    id: 'direct',
    at: 2,
    duration: 1,
    label: 'Direct the model',
    detail: 'Cursor and agents draft structure, copy, and implementation. Sohaib supplies context, files, and the bar the work must clear.',
  },
  {
    id: 'challenge',
    at: 3,
    duration: 1,
    label: 'Challenge the draft',
    detail: 'He reads the diff like a reviewer: security, state, accessibility, and whether the product actually solves the brief.',
  },
  {
    id: 'verify',
    at: 4,
    duration: 1,
    label: 'Verify in the product',
    detail: 'He runs the flow, checks edge states, and rewrites anything the model guessed. Speed never replaces ownership.',
  },
  {
    id: 'ship',
    at: 5,
    duration: 1,
    label: 'Ship as the engineer',
    detail: 'The commit, the deploy, and the judgment stay his. AI accelerates the work. Sohaib remains accountable for it.',
  },
];

export const signalSchoolBeats: SequenceBeat[] = [
  { id: 'learn', at: 0, duration: 1, label: 'Learn', detail: '56 short lessons across eight modules, from basics to real-capital warnings.' },
  { id: 'paper', at: 1, duration: 1, label: 'Paper trade', detail: 'Pretend money, a journal, and stable rules before any real size is considered.' },
  { id: 'review', at: 2, duration: 1, label: 'Review', detail: 'Readiness checks, risk calculators, and heavy warnings. Many students stay in paper.' },
];

export function beatAt(beats: SequenceBeat[], time: number): SequenceBeat {
  return [...beats].reverse().find((beat) => time >= beat.at) ?? beats[0];
}

export function beatProgress(beat: SequenceBeat, time: number): number {
  return Math.min(1, Math.max(0, (time - beat.at) / beat.duration));
}

export const marqueeItems = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'MongoDB',
  'AWS',
  'React Native',
  'Signal School',
  'Cursor',
  'CI/CD',
  'System Design',
  'Paper Trading Education',
];
