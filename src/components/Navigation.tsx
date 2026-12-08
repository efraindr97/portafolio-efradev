import { useCallback, useEffect, useState } from 'react';
import {
  FolderKanban,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type ColorScheme = 'light' | 'dark';

interface NavItem {
  id: string;
  href: string;
  label: string;
  mobileLabel: string;
  Icon: typeof Home;
}

const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', href: '#home', label: 'Inicio', mobileLabel: 'Inicio', Icon: Home },
  { id: 'about', href: '#about', label: 'Sobre Mí', mobileLabel: 'Sobre', Icon: User },
  { id: 'skills', href: '#skills', label: 'Stack', mobileLabel: 'Stack', Icon: Layers },
  {
    id: 'projects',
    href: '#projects',
    label: 'Proyectos',
    mobileLabel: 'Proyectos',
    Icon: FolderKanban,
  },
  { id: 'contact', href: '#contact', label: 'Contacto', mobileLabel: 'Contacto', Icon: Mail },
] as const;

const STORAGE_KEY = 'color-scheme';

function getSystemScheme(): ColorScheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme(): ColorScheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'dark' || val === 'light') return val;
    return null;
  } catch {
    return null;
  }
}

function getEffectiveScheme(): ColorScheme {
  return getStoredScheme() ?? getSystemScheme();
}

function applyMetaColorScheme(value: 'dark' | 'light' | 'light dark') {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', value);
  }
}

export function Navigation() {
  const [activeId, setActiveId] = useState<string>('home');
  const [effectiveScheme, setEffectiveScheme] = useState<ColorScheme>('dark');
  const [isHydrated, setIsHydrated] = useState(false);

  // Sync theme state on mount, OS preference change, and cross-tab storage events
  useEffect(() => {
    setEffectiveScheme(getEffectiveScheme());
    setIsHydrated(true);

    const darkMql = window.matchMedia('(prefers-color-scheme: dark)');

    const syncFromEnvironment = () => {
      const stored = getStoredScheme();
      if (stored) {
        applyMetaColorScheme(stored);
        setEffectiveScheme(stored);
      } else {
        applyMetaColorScheme('light dark');
        setEffectiveScheme(darkMql.matches ? 'dark' : 'light');
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      syncFromEnvironment();
    };

    darkMql.addEventListener('change', syncFromEnvironment);
    window.addEventListener('storage', handleStorage);

    return () => {
      darkMql.removeEventListener('change', syncFromEnvironment);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const handleToggleColorScheme = useCallback(() => {
    const current = getEffectiveScheme();
    const next: ColorScheme = current === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    try {
      if (next !== system) {
        localStorage.setItem(STORAGE_KEY, next);
        applyMetaColorScheme(next);
      } else {
        localStorage.removeItem(STORAGE_KEY);
        applyMetaColorScheme('light dark');
      }
    } catch {
      applyMetaColorScheme(next);
    }

    setEffectiveScheme(next);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId: string | null = null;
        let bestRatio = 0;

        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const handleEdgeScroll = () => {
      if (window.scrollY < 100) {
        setActiveId('home');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveId('contact');
      }
    };

    window.addEventListener('scroll', handleEdgeScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleEdgeScroll);
    };
  }, []);

  const toggleAriaLabel =
    effectiveScheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <>
      {/* Top Responsive Header */}
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => setActiveId('home')}
            aria-label="EfrainDev — Volver al inicio"
            className={cn(
              'wm-glass inline-flex min-h-10 shrink-0 items-center rounded-full px-3 py-2 sm:min-h-11 sm:px-4',
              'font-display text-base tracking-tight text-ink sm:text-xl',
              'transition-[border-color,transform] duration-150 hover:border-border-strong'
            )}
          >
            <span className="text-brand-fuchsia-text" aria-hidden="true">
              &lt;
            </span>
            <span>EfrainDev</span>
            <span className="text-brand-electric-text" aria-hidden="true">
              /&gt;
            </span>
          </a>

          {/* Desktop Floating Glass Pill Navigation */}
          <nav
            aria-label="Navegación principal"
            className="wm-glass hidden items-center gap-1 rounded-full p-1.5 md:flex"
          >
            {NAV_ITEMS.map(({ id, href, label }) => {
              const isActive = activeId === id;
              return (
                <a
                  key={id}
                  href={href}
                  onClick={() => setActiveId(id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'inline-flex min-h-10 items-center rounded-full px-4 py-2 text-sm font-medium',
                    'transition-[background-color,color,box-shadow] duration-150',
                    isActive
                      ? 'bg-brand-fuchsia text-brand-fuchsia-fg shadow-[var(--shadow-sm)]'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                  )}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Cluster: Social Links + Theme Toggle */}
          <div className="wm-glass flex items-center gap-1 rounded-full p-1">
            <a
              href="https://github.com/efraindr97"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de EfrainDev (se abre en una nueva pestaña)"
              className={cn(
                'inline-flex min-h-10 min-w-10 items-center justify-center rounded-full sm:min-h-11 sm:min-w-11',
                'text-ink-secondary transition-colors duration-150',
                'hover:bg-subtle hover:text-ink'
              )}
            >
              <Github className="h-4.5 w-4.5" aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/efrainqr97/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de EfrainDev (se abre en una nueva pestaña)"
              className={cn(
                'inline-flex min-h-10 min-w-10 items-center justify-center rounded-full sm:min-h-11 sm:min-w-11',
                'text-ink-secondary transition-colors duration-150',
                'hover:bg-subtle hover:text-brand-electric-text'
              )}
            >
              <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
            </a>

            <span
              className="mx-0.5 h-5 w-px bg-border-subtle"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={handleToggleColorScheme}
              aria-label={toggleAriaLabel}
              title={toggleAriaLabel}
              className={cn(
                'inline-flex min-h-10 min-w-10 items-center justify-center rounded-full cursor-pointer sm:min-h-11 sm:min-w-11',
                'text-ink transition-[background-color,color,transform] duration-150',
                'hover:bg-subtle active:scale-95'
              )}
            >
              {isHydrated ? (
                effectiveScheme === 'dark' ? (
                  <Sun
                    className="h-4.5 w-4.5 text-brand-electric-text"
                    aria-hidden="true"
                  />
                ) : (
                  <Moon
                    className="h-4.5 w-4.5 text-brand-fuchsia-text"
                    aria-hidden="true"
                  />
                )
              ) : (
                <Sun className="h-4.5 w-4.5 opacity-60" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Watermelon Dock */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-3 bottom-3 z-40 pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="wm-glass mx-auto grid max-w-md grid-cols-5 items-center gap-1 rounded-2xl p-1.5 shadow-[var(--shadow-md)]">
          {NAV_ITEMS.map(({ id, href, mobileLabel, Icon }) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={href}
                onClick={() => setActiveId(id)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative flex min-h-11 min-w-11 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5',
                  'text-[11px] font-medium leading-none transition-[background-color,color] duration-150',
                  isActive
                    ? 'bg-brand-fuchsia-soft text-brand-fuchsia-text'
                    : 'text-ink-muted hover:bg-subtle hover:text-ink'
                )}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    isActive ? 'text-brand-fuchsia-text' : 'text-current'
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{mobileLabel}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 h-0.5 w-5 rounded-full"
                    style={{
                      backgroundImage:
                        'linear-gradient(90deg, var(--brand-fuchsia) 0%, var(--brand-electric) 100%)',
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export default Navigation;
