import {
  Box,
  Cpu,
  Database,
  Gauge,
  Globe,
  MapPin,
} from 'lucide-react';
import { WMBadge, WMCard } from '@/components/ui/WatermelonPrimitives';
import { InView, Spotlight } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

interface MetricItem {
  value: string;
  label: string;
  detail: string;
  accent: 'fuchsia' | 'electric';
}

interface SpecialtyItem {
  title: string;
  description: string;
  stack: string;
  tone: 'fuchsia' | 'electric' | 'dual';
  Icon: typeof Box;
}

const METRICS: MetricItem[] = [
  {
    value: '10',
    label: 'Proyectos en producción',
    detail: 'Webs editoriales, e-commerce y apps FullStack activas.',
    accent: 'fuchsia',
  },
  {
    value: '4',
    label: 'Lanzamientos recientes en Netlify',
    detail: 'FPC27, Alex Ruiz ORIGEN, FJE España y Pupilo Parfums.',
    accent: 'electric',
  },
  {
    value: 'FullStack',
    label: 'Frontend + Backend + IA',
    detail: 'Arquitectura end-to-end orientada a rendimiento real.',
    accent: 'fuchsia',
  },
];

const SPECIALTIES: SpecialtyItem[] = [
  {
    title: 'Frontend & UI 3D',
    description:
      'Interfaces reactivas con Astro Islands, React, TypeScript y escenas WebGL ligeras que mantienen 60fps en móvil y escritorio.',
    stack: 'Astro 5 · React · TypeScript · Three.js',
    tone: 'fuchsia',
    Icon: Box,
  },
  {
    title: 'Backend & Bases de Datos',
    description:
      'Lógica de servidor clara, autenticación, validación en ambas capas y modelado relacional preparado para escalar.',
    stack: 'PHP 8 · MySQL · MVC · REST',
    tone: 'electric',
    Icon: Database,
  },
  {
    title: 'Rendimiento & Accesibilidad',
    description:
      'HTML semántico, contraste WCAG AA en modo claro/oscuro, navegación por teclado, reduced-motion y Core Web Vitals cuidados.',
    stack: 'WCAG AA · LCP/INP · Native Dialog · A11y',
    tone: 'dual',
    Icon: Gauge,
  },
];

export function AboutBento() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <InView className="mb-10 max-w-2xl space-y-4 sm:mb-12">
          <WMBadge variant="fuchsia" dot>
            Sobre mí
          </WMBadge>
          <h2
            id="about-heading"
            className="text-[var(--text-h2)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink"
          >
            Ingeniería limpia y{' '}
            <span className="wm-gradient-text">experiencias interactivas</span>
          </h2>
          <p className="text-[var(--text-body)] text-ink-secondary leading-[var(--leading-normal)]">
            Diseño y construyo productos web desde Madrid con foco en velocidad de carga,
            código mantenible y detalle visual medible.
          </p>
        </InView>

        {/* Bento Grid asimétrico — sin cards anidadas dentro de cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Bloque principal de perfil */}
          <InView className="md:col-span-7 lg:col-span-8">
            <WMCard
              as="article"
              padding="lg"
              className="scroll-reveal relative flex h-full flex-col justify-between overflow-hidden"
            >
              <Spotlight tone="dual" size={340} />

              <div className="relative z-10 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <WMBadge variant="electric" dot>
                    2+ años de experiencia
                  </WMBadge>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-brand-fuchsia-text" aria-hidden="true" />
                    Madrid, España
                  </span>
                </div>

                <h3 className="text-[var(--text-h3)] font-bold leading-[var(--leading-snug)] tracking-[var(--tracking-tight)] text-ink">
                  De la arquitectura semántica al microdetalle 3D, sin sacrificar rendimiento.
                </h3>

                <div className="space-y-3 text-[var(--text-body)] text-ink-secondary leading-[var(--leading-normal)]">
                  <p>
                    Soy <strong className="font-semibold text-ink">Efraín Quesquén</strong>,
                    desarrollador FullStack especializado en interfaces rápidas con Astro, React,
                    TypeScript y Tailwind CSS, complementadas con backend en PHP y MySQL.
                  </p>
                  <p>
                    Cada proyecto parte de una estructura clara: tokens semánticos, estados reales
                    de carga y error, accesibilidad nativa y flujos asistidos con IA para iterar
                    con precisión en producción.
                  </p>
                </div>
              </div>

              <dl className="relative z-10 mt-8 grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 sm:grid-cols-3">
                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[var(--tracking-wide)] text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-brand-fuchsia-text" aria-hidden="true" />
                    Ubicación
                  </dt>
                  <dd className="text-[var(--text-sm)] font-semibold text-ink">
                    Madrid · CET
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[var(--tracking-wide)] text-ink-muted">
                    <Globe className="h-3.5 w-3.5 text-brand-electric-text" aria-hidden="true" />
                    Modalidad
                  </dt>
                  <dd className="text-[var(--text-sm)] font-semibold text-ink">
                    Remoto / Híbrido
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[var(--tracking-wide)] text-ink-muted">
                    <Cpu className="h-3.5 w-3.5 text-brand-fuchsia-text" aria-hidden="true" />
                    Enfoque
                  </dt>
                  <dd className="text-[var(--text-sm)] font-semibold text-ink">
                    Web Rápida & 3D
                  </dd>
                </div>
              </dl>
            </WMCard>
          </InView>

          {/* Bloque de métricas reales */}
          <InView delay={0.08} className="md:col-span-5 lg:col-span-4">
            <WMCard
              as="section"
              padding="lg"
              elevated
              aria-label="Métricas clave de experiencia"
              className="scroll-reveal relative flex h-full flex-col justify-between overflow-hidden"
            >
              <Spotlight tone="fuchsia" size={280} />

              <div className="relative z-10">
                <p className="mb-5 font-mono text-xs font-medium uppercase tracking-[var(--tracking-wide)] text-ink-muted">
                  Indicadores reales
                </p>

                <dl className="divide-y divide-border-subtle">
                  {METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <dt className="sr-only">{metric.label}</dt>
                      <dd className="space-y-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            className={cn(
                              'font-display text-2xl font-bold tracking-tight break-words sm:text-3xl lg:text-4xl',
                              metric.accent === 'fuchsia'
                                ? 'text-brand-fuchsia-text'
                                : 'text-brand-electric-text'
                            )}
                          >
                            {metric.value}
                          </span>
                        </div>
                        <p className="text-[var(--text-sm)] font-semibold text-ink">
                          {metric.label}
                        </p>
                        <p className="text-xs leading-relaxed text-ink-muted">
                          {metric.detail}
                        </p>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </WMCard>
          </InView>

          {/* 3 bloques de especialidad */}
          {SPECIALTIES.map(({ title, description, stack, tone, Icon }, index) => (
            <InView
              key={title}
              delay={0.06 * (index + 1)}
              className="md:col-span-4"
            >
              <WMCard
                as="article"
                padding="md"
                interactive
                className="scroll-reveal relative flex h-full flex-col justify-between overflow-hidden"
              >
                <Spotlight tone={tone} size={240} />

                <div className="relative z-10 space-y-4">
                  <div
                    className={cn(
                      'inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] border',
                      tone === 'electric'
                        ? 'border-[color-mix(in_oklch,var(--brand-electric)_30%,transparent)] bg-brand-electric-soft text-brand-electric-text'
                        : 'border-[color-mix(in_oklch,var(--brand-fuchsia)_30%,transparent)] bg-brand-fuchsia-soft text-brand-fuchsia-text'
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold tracking-[var(--tracking-tight)] text-ink">
                      {title}
                    </h3>
                    <p className="text-[var(--text-sm)] leading-relaxed text-ink-secondary">
                      {description}
                    </p>
                  </div>
                </div>

                <p className="relative z-10 mt-6 border-t border-border-subtle pt-4 font-mono text-xs text-ink-muted">
                  {stack}
                </p>
              </WMCard>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutBento;
