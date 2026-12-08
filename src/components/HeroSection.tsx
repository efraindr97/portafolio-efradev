import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Terminal } from 'lucide-react';
import {
  BorderTrail,
  Magnetic,
  Spotlight,
  TextScramble,
  Tilt,
} from '@/components/motion/MotionPrimitives';
import {
  WMBadge,
  WMButton,
  WMCard,
  WMSkeleton,
} from '@/components/ui/WatermelonPrimitives';
import { cn } from '@/lib/utils';

type TerminalTabId = 'config' | 'deploy';

interface TerminalTab {
  id: TerminalTabId;
  fileName: string;
  language: string;
}

const TERMINAL_TABS: readonly TerminalTab[] = [
  { id: 'config', fileName: 'efrain.config.ts', language: 'TypeScript 5.7' },
  { id: 'deploy', fileName: 'deploy.status.json', language: 'JSON · Edge' },
] as const;

const CORE_STACK = ['Astro', 'React', 'TypeScript', 'PHP', 'SQL'] as const;

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<TerminalTabId>('config');
  const [isTerminalLoading, setIsTerminalLoading] = useState(true);
  const [scrambleKey, setScrambleKey] = useState(0);

  const tabRefs = useRef<Record<TerminalTabId, HTMLButtonElement | null>>({
    config: null,
    deploy: null,
  });
  const timerRef = useRef<number | null>(null);

  const triggerBriefSkeleton = useCallback((durationMs: number) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setIsTerminalLoading(false);
      return;
    }

    setIsTerminalLoading(true);
    timerRef.current = window.setTimeout(() => {
      setIsTerminalLoading(false);
      timerRef.current = null;
    }, durationMs);
  }, []);

  // Brief authentic skeleton state on initial hydration
  useEffect(() => {
    triggerBriefSkeleton(280);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [triggerBriefSkeleton]);

  const selectTab = useCallback(
    (nextTab: TerminalTabId) => {
      if (nextTab === activeTab) return;
      setActiveTab(nextTab);
      setScrambleKey((prev) => prev + 1);
      triggerBriefSkeleton(210);
    },
    [activeTab, triggerBriefSkeleton]
  );

  const handleTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % TERMINAL_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + TERMINAL_TABS.length) % TERMINAL_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TERMINAL_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = TERMINAL_TABS[nextIndex]!;
      selectTab(targetTab.id);
      tabRefs.current[targetTab.id]?.focus();
    }
  };

  const activeMeta =
    TERMINAL_TABS.find((tab) => tab.id === activeTab) ?? TERMINAL_TABS[0]!;

  return (
    <section
      id="home"
      aria-labelledby="main-content"
      className="relative z-10 flex min-h-[min(92dvh,56rem)] items-center pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (7/12): Crisp Display Hierarchy & Direct Actions */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <WMBadge variant="electric" dot>
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Madrid, ES · FullStack Developer</span>
            </WMBadge>

            <h1
              id="main-content"
              tabIndex={-1}
              className={cn(
                'max-w-full break-words scroll-mt-28 font-display text-[var(--text-hero)] font-normal',
                'leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink',
                'focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-focus-ring'
              )}
            >
              <span className="block">EFRAINDEV</span>
              <span className="wm-gradient-text block">ARQUITECTURA WEB</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Efrain · FullStack Developer en Madrid. Diseño y desarrollo aplicaciones
              web rápidas, accesibles y escalables con{' '}
              <span className="font-semibold text-ink">
                Astro, React, TypeScript, PHP y SQL
              </span>
              .
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Magnetic intensity={0.2} range={90}>
                <WMButton as="a" href="#projects" variant="primary" size="lg">
                  <span>Ver 10 Proyectos</span>
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </WMButton>
              </Magnetic>

              <WMButton as="a" href="#contact" variant="secondary" size="lg">
                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                <span>Contactar</span>
              </WMButton>
            </div>

            {/* Scannable Stack Metadata Strip */}
            <dl className="mt-2 grid w-full max-w-xl grid-cols-3 gap-4 border-t border-border-subtle pt-6 sm:gap-6">
              <div>
                <dt className="font-mono text-xs text-ink-muted">Proyectos</dt>
                <dd className="mt-1 font-display text-2xl text-ink sm:text-3xl">10+</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-muted">Core Stack</dt>
                <dd className="mt-1 font-mono text-xs font-medium text-ink sm:text-sm">
                  {CORE_STACK.slice(0, 3).join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-muted">Backend &amp; DB</dt>
                <dd className="mt-1 font-mono text-xs font-medium text-brand-electric-text sm:text-sm">
                  PHP · SQL · APIs
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column (5/12): Interactive 3D Dev Terminal */}
          <div className="lg:col-span-5">
            <Tilt rotationFactor={6} perspective={1100} className="w-full">
              <WMCard
                elevated
                padding="none"
                className="relative overflow-hidden border-border-subtle/90 bg-elevated/95 backdrop-blur-md"
              >
                <Spotlight tone="dual" size={280} />
                <BorderTrail tone="dual" size={84} duration={7} />

                {/* Terminal Chrome Header */}
                <div className="relative z-10 flex items-center justify-between gap-2 border-b border-border-subtle bg-subtle/60 px-4 py-3">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-fuchsia" />
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-electric" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  </div>

                  <div className="flex min-w-0 items-center gap-1.5 font-mono text-xs text-ink-secondary">
                    <Terminal
                      className="h-3.5 w-3.5 shrink-0 text-brand-electric-text"
                      aria-hidden="true"
                    />
                    <TextScramble
                      key={scrambleKey}
                      as="span"
                      duration={0.45}
                      speed={30}
                      className="truncate font-medium text-ink"
                    >
                      {activeMeta.fileName}
                    </TextScramble>
                  </div>

                  <WMBadge variant="success" size="sm" dot>
                    READY
                  </WMBadge>
                </div>

                {/* Accessible WAI-ARIA Tablist */}
                <div
                  role="tablist"
                  aria-label="Archivos del entorno de desarrollo de EfrainDev"
                  className="relative z-10 flex border-b border-border-subtle bg-surface/70 px-2 pt-2"
                >
                  {TERMINAL_TABS.map((tab, index) => {
                    const isSelected = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        ref={(el) => {
                          tabRefs.current[tab.id] = el;
                        }}
                        id={`hero-tab-${tab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={`hero-tabpanel-${tab.id}`}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => selectTab(tab.id)}
                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                        className={cn(
                          'relative inline-flex min-h-10 items-center rounded-t-lg px-3.5 py-2',
                          'font-mono text-xs font-medium transition-colors duration-150 cursor-pointer',
                          isSelected
                            ? 'bg-elevated text-ink'
                            : 'text-ink-muted hover:bg-subtle/60 hover:text-ink-secondary'
                        )}
                      >
                        <span>{tab.fileName}</span>
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-0.5"
                            style={{
                              backgroundImage:
                                'linear-gradient(90deg, var(--brand-fuchsia) 0%, var(--brand-electric) 100%)',
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Terminal Code Viewport / Accessible Tabpanel */}
                <div
                  id={`hero-tabpanel-${activeTab}`}
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${activeTab}`}
                  aria-busy={isTerminalLoading}
                  tabIndex={0}
                  className="relative z-10 min-h-[268px] p-5 font-mono text-xs leading-relaxed sm:text-[13px]"
                >
                  {isTerminalLoading ? (
                    <div className="space-y-3">
                      <span className="visually-hidden" role="status" aria-live="polite">
                        Cargando contenido del archivo...
                      </span>
                      <WMSkeleton variant="text" className="w-3/5" />
                      <WMSkeleton variant="text" lines={5} />
                      <div className="flex gap-2 pt-2">
                        <WMSkeleton variant="rect" className="h-6 w-24 rounded-full" />
                        <WMSkeleton variant="rect" className="h-6 w-28 rounded-full" />
                      </div>
                    </div>
                  ) : activeTab === 'config' ? (
                    <pre className="overflow-x-auto text-ink">
                      <code>
                        <span className="text-brand-fuchsia-text">export const</span>{' '}
                        <span className="text-brand-electric-text">developer</span> = {'{\n'}
                        {'  '}name:{' '}
                        <span className="text-state-success">&apos;EfrainDev&apos;</span>,{'\n'}
                        {'  '}role:{' '}
                        <span className="text-state-success">&apos;FullStack Developer&apos;</span>,
                        {'\n'}
                        {'  '}location:{' '}
                        <span className="text-state-success">&apos;Madrid, ES&apos;</span>,{'\n'}
                        {'  '}frontend: [
                        <span className="text-brand-electric-text">&apos;Astro&apos;</span>,{' '}
                        <span className="text-brand-electric-text">&apos;React&apos;</span>,{' '}
                        <span className="text-brand-electric-text">&apos;TypeScript&apos;</span>],
                        {'\n'}
                        {'  '}backend: [
                        <span className="text-brand-fuchsia-text">&apos;PHP&apos;</span>,{' '}
                        <span className="text-brand-fuchsia-text">&apos;SQL&apos;</span>,{' '}
                        <span className="text-brand-fuchsia-text">&apos;REST APIs&apos;</span>],
                        {'\n'}
                        {'  '}standards: {'{\n'}
                        {'    '}wcag:{' '}
                        <span className="text-state-success">&apos;AA+&apos;</span>,{'\n'}
                        {'    '}performance:{' '}
                        <span className="text-brand-electric-text">99</span>,{'\n'}
                        {'  }'},{'\n'}
                        {'};'}
                      </code>
                    </pre>
                  ) : (
                    <pre className="overflow-x-auto text-ink">
                      <code>
                        {'{\n'}
                        {'  '}
                        <span className="text-brand-electric-text">&quot;service&quot;</span>:{' '}
                        <span className="text-state-success">&quot;efraindev.portfolio&quot;</span>,
                        {'\n'}
                        {'  '}
                        <span className="text-brand-electric-text">&quot;status&quot;</span>:{' '}
                        <span className="text-state-success">&quot;operational&quot;</span>,{'\n'}
                        {'  '}
                        <span className="text-brand-electric-text">&quot;engine&quot;</span>:{' '}
                        <span className="text-brand-fuchsia-text">
                          &quot;Astro 5 + Three.js WebGL&quot;
                        </span>
                        ,{'\n'}
                        {'  '}
                        <span className="text-brand-electric-text">&quot;theme&quot;</span>:{' '}
                        <span className="text-state-success">
                          &quot;light-dark() OKLCH&quot;
                        </span>
                        ,{'\n'}
                        {'  '}
                        <span className="text-brand-electric-text">&quot;projectsLive&quot;</span>:{' '}
                        <span className="text-brand-fuchsia-text">10</span>,{'\n'}
                        {'  '}
                        <span className="text-brand-electric-text">&quot;availability&quot;</span>:{' '}
                        <span className="text-state-success">
                          &quot;open-for-collaborations&quot;
                        </span>
                        {'\n}'}
                      </code>
                    </pre>
                  )}
                </div>

                {/* Terminal Status Footer */}
                <div className="relative z-10 flex items-center justify-between gap-3 border-t border-border-subtle bg-subtle/45 px-4 py-2.5 font-mono text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5 text-state-success">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>0 errores · WCAG AA</span>
                  </span>
                  <span className="truncate">{activeMeta.language}</span>
                </div>
              </WMCard>
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
