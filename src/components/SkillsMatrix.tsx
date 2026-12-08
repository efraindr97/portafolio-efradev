import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
} from '@/data/skills';
import {
  WMBadge,
  WMCard,
  WMSkeleton,
} from '@/components/ui/WatermelonPrimitives';
import { InView, Spotlight, Tilt } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

type ActiveSkillCategory = 'Todas' | SkillCategory;

function SkillCardSkeleton() {
  return (
    <WMCard padding="md" className="flex min-h-[136px] flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2">
          <WMSkeleton variant="text" className="h-5 w-2/3" />
          <WMSkeleton variant="text" className="h-3.5 w-1/3" />
        </div>
        <WMSkeleton variant="rect" className="h-6 w-20 rounded-full" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <WMSkeleton variant="text" className="h-3 w-16" />
          <WMSkeleton variant="text" className="h-3.5 w-10" />
        </div>
        <WMSkeleton variant="rect" className="h-2 w-full rounded-full" />
      </div>
    </WMCard>
  );
}

export function SkillsMatrix() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ActiveSkillCategory>('Todas');
  const [isLoading, setIsLoading] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<ActiveSkillCategory, number> = {
      Todas: SKILLS.length,
      Frontend: 0,
      Backend: 0,
      'Workflow & IA': 0,
    };

    for (const skill of SKILLS) {
      counts[skill.category] += 1;
    }

    return counts;
  }, []);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'Todas') return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category: ActiveSkillCategory) => {
    if (category === activeCategory) return;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    setActiveCategory(category);

    if (prefersReducedMotion) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    timerRef.current = window.setTimeout(() => {
      setIsLoading(false);
      timerRef.current = null;
    }, 180);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <InView className="mb-8 flex flex-col gap-6 md:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <WMBadge variant="electric" dot>
              Stack técnico
            </WMBadge>
            <h2
              id="skills-heading"
              className="text-[var(--text-h2)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink"
            >
              Tecnologías con las que{' '}
              <span className="wm-gradient-text">construyo en producción</span>
            </h2>
            <p className="text-[var(--text-body)] text-ink-secondary leading-[var(--leading-normal)]">
              Filtra por especialidad para ver el nivel real de dominio y enfoque técnico de
              cada herramienta.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar habilidades por categoría"
            className="flex flex-wrap gap-2"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={cn(
                    'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-pill)] border px-4 py-2 text-[var(--text-sm)] font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 active:scale-[0.98]',
                    isActive
                      ? 'border-transparent bg-brand-fuchsia text-brand-fuchsia-fg shadow-[var(--shadow-glow-fuchsia)]'
                      : 'border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:bg-subtle hover:text-ink'
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-[11px] tabular-nums',
                      isActive
                        ? 'border border-current/25 text-current'
                        : 'bg-subtle text-ink-muted'
                    )}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </InView>

        <div
          aria-busy={isLoading}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {isLoading ? (
            <>
              <span className="visually-hidden" role="status" aria-live="polite">
                Actualizando lista de habilidades...
              </span>
              {Array.from({ length: Math.max(2, filteredSkills.length) }).map(
                (_, index) => (
                  <SkillCardSkeleton key={`skill-skeleton-${index}`} />
                )
              )}
            </>
          ) : (
            filteredSkills.map((skill) => (
              <Tilt
                key={skill.name}
                rotationFactor={5}
                className="scroll-reveal h-full"
              >
                <WMCard
                  as="article"
                  padding="md"
                  interactive
                  className="relative flex h-full min-h-[136px] flex-col justify-between gap-5 overflow-hidden"
                >
                  <Spotlight tone={skill.accent} size={220} />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <h3 className="truncate text-base font-bold text-ink">
                        {skill.name}
                      </h3>
                      <p className="font-mono text-xs text-ink-muted">
                        {skill.category}
                      </p>
                    </div>
                    <WMBadge variant={skill.accent} size="sm" className="shrink-0">
                      {skill.tag}
                    </WMBadge>
                  </div>

                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink-secondary">Dominio</span>
                      <span
                        className={cn(
                          'font-mono font-semibold tabular-nums',
                          skill.accent === 'fuchsia'
                            ? 'text-brand-fuchsia-text'
                            : 'text-brand-electric-text'
                        )}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    <div
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Nivel de dominio en ${skill.name}: ${skill.level} por ciento`}
                      className="h-2 w-full overflow-hidden rounded-full bg-subtle"
                    >
                      <div
                        className={cn(
                          'h-full rounded-full transition-[width] duration-500 ease-out',
                          skill.accent === 'fuchsia'
                            ? 'bg-brand-fuchsia shadow-[var(--shadow-glow-fuchsia)]'
                            : 'bg-brand-electric shadow-[var(--shadow-glow-electric)]'
                        )}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </WMCard>
              </Tilt>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default SkillsMatrix;
