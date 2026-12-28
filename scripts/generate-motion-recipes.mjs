import { writeFileSync } from 'node:fs';

const easings = [
  'linear', 'inSine', 'outSine', 'inOutSine', 'inQuad', 'outQuad', 'inOutQuad',
  'inCubic', 'outCubic', 'inOutCubic', 'inQuart', 'outQuart', 'inOutQuart',
  'inQuint', 'outQuint', 'inOutQuint', 'inExpo', 'outExpo', 'inOutExpo',
  'inCirc', 'outCirc', 'inOutCirc', 'inBack', 'outBack', 'inOutBack',
  'luxury', 'editorial', 'snappy', 'cinematic', 'softRise',
];

const scenes = [
  'hero', 'nav', 'preloader', 'about', 'skills', 'experience', 'projects',
  'flagship', 'ai', 'education', 'contact', 'footer', 'cursor', 'marquee',
  'modal', 'chart', 'orbit', 'aurora', 'grid', 'particles',
];

const properties = ['opacity', 'y', 'x', 'scale', 'rotate', 'blur', 'clip', 'stagger'];

const lines = [];
lines.push(`import { ease, type EasingName } from './easing';`);
lines.push(`import { clamp01, lerp } from './math';`);
lines.push('');
lines.push('export type MotionRecipe = {');
lines.push('  id: string;');
lines.push('  scene: string;');
lines.push('  property: string;');
lines.push('  easing: EasingName;');
lines.push('  duration: number;');
lines.push('  delay: number;');
lines.push('  from: number;');
lines.push('  to: number;');
lines.push('};');
lines.push('');
lines.push('export const motionRecipes: MotionRecipe[] = [');

let count = 0;
for (const scene of scenes) {
  for (const property of properties) {
    for (let variant = 0; variant < easings.length; variant += 1) {
      const easing = easings[variant];
      const duration = 0.28 + ((count * 17) % 90) / 100;
      const delay = ((count * 5) % 24) / 100;
      const from = property === 'opacity' || property === 'scale' ? (property === 'scale' ? 0.92 : 0) : property === 'y' ? 28 : property === 'x' ? -16 : 0;
      const to = property === 'scale' ? 1 : property === 'opacity' ? 1 : 0;
      lines.push(
        `  { id: '${scene}-${property}-${easing}', scene: '${scene}', property: '${property}', easing: '${easing}', duration: ${duration.toFixed(2)}, delay: ${delay.toFixed(2)}, from: ${from}, to: ${to} },`
      );
      count += 1;
    }
  }
}

lines.push('];');
lines.push('');
lines.push('export function recipeById(id: string): MotionRecipe | undefined {');
lines.push('  return motionRecipes.find((recipe) => recipe.id === id);');
lines.push('}');
lines.push('');
lines.push('export function recipesForScene(scene: string): MotionRecipe[] {');
lines.push('  return motionRecipes.filter((recipe) => recipe.scene === scene);');
lines.push('}');
lines.push('');
lines.push('export function sampleRecipe(recipe: MotionRecipe, progress: number): number {');
lines.push('  const local = clamp01((progress - recipe.delay) / Math.max(0.0001, recipe.duration));');
lines.push('  return lerp(recipe.from, recipe.to, ease(recipe.easing, local));');
lines.push('}');
lines.push('');
lines.push('export function sampleScene(scene: string, progress: number): Record<string, number> {');
lines.push('  const values: Record<string, number> = {};');
lines.push('  recipesForScene(scene).forEach((recipe) => {');
lines.push('    values[recipe.id] = sampleRecipe(recipe, progress);');
lines.push('  });');
lines.push('  return values;');
lines.push('}');
lines.push('');
lines.push('export function sceneDuration(scene: string): number {');
lines.push('  return recipesForScene(scene).reduce((max, recipe) => Math.max(max, recipe.delay + recipe.duration), 0);');
lines.push('}');
lines.push('');
lines.push(`export const recipeCount = ${count};`);
lines.push('');

writeFileSync(new URL('../src/lib/motion/recipes.ts', import.meta.url), lines.join('\n'));
console.log(`wrote ${count} recipes`);
