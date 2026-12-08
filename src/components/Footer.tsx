import { useReducedMotion } from 'motion/react';
import { ArrowUp, Terminal } from 'lucide-react';
import { WMButton } from '@/components/ui/WatermelonPrimitives';

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const handleReplayMatrix = () => {
    window.dispatchEvent(new CustomEvent('efraindev:replay-preloader'));
  };

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative z-10 border-t border-border-subtle bg-surface/85 backdrop-blur-md pb-[calc(8.5rem+env(safe-area-inset-bottom))] md:pb-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
        <div className="flex flex-col items-center gap-1.5 text-center md:items-start md:text-left">
          <a
            href="#home"
            aria-label="EfrainDev — Volver al inicio"
            className="font-display text-xl font-bold tracking-tight text-ink transition-opacity hover:opacity-85"
          >
            <span className="wm-gradient-text" aria-hidden="true">&lt;EfrainDev/&gt;</span>
          </a>
          <p className="text-xs text-ink-muted">
            © {currentYear} Efraín Quesquén · Astro, React, TypeScript &amp; WebGL.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <WMButton
            variant="ghost"
            size="sm"
            onClick={handleReplayMatrix}
          >
            <Terminal className="h-4 w-4 text-brand-fuchsia-text" aria-hidden="true" />
            <span>Repetir intro Matrix</span>
          </WMButton>

          <WMButton
            variant="secondary"
            size="sm"
            onClick={handleScrollTop}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Volver arriba</span>
          </WMButton>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
