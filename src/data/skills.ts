export type SkillCategory = 'Frontend' | 'Backend' | 'Workflow & IA';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  level: number;
  tag: string;
  accent: 'fuchsia' | 'electric';
}

export const SKILLS: SkillItem[] = [
  { name: 'Astro 5 & Islands', category: 'Frontend', level: 88, tag: 'Performance', accent: 'fuchsia' },
  { name: 'React & Hooks', category: 'Frontend', level: 84, tag: 'UI Architecture', accent: 'electric' },
  { name: 'TypeScript', category: 'Frontend', level: 82, tag: 'Strict Types', accent: 'electric' },
  { name: 'Tailwind CSS v4', category: 'Frontend', level: 92, tag: 'Design Tokens', accent: 'fuchsia' },
  { name: 'HTML5 / CSS3 / SASS', category: 'Frontend', level: 92, tag: 'Semántica & A11y', accent: 'fuchsia' },
  { name: 'JavaScript (ES6+)', category: 'Frontend', level: 88, tag: 'DOM & Web APIs', accent: 'electric' },
  { name: 'PHP 8', category: 'Backend', level: 82, tag: 'MVC / Server', accent: 'fuchsia' },
  { name: 'SQL / MySQL', category: 'Backend', level: 80, tag: 'Relacional', accent: 'electric' },
  { name: 'Git & Netlify Deploy', category: 'Workflow & IA', level: 84, tag: 'CI / Edge CDN', accent: 'electric' },
  { name: 'Prompt Engineering', category: 'Workflow & IA', level: 88, tag: 'AI Workflows', accent: 'fuchsia' },
];

export const SKILL_CATEGORIES: ('Todas' | SkillCategory)[] = [
  'Todas',
  'Frontend',
  'Backend',
  'Workflow & IA',
];
