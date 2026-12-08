import { useCallback, useEffect, useRef, useState } from 'react';
import { SkipForward } from 'lucide-react';
import { cn } from '@/lib/utils';

type PreloaderPhase = 'idle' | 'crt' | 'matrix' | 'done';

const SESSION_KEY = 'efraindev_intro_seen';
const CRT_DURATION_MS = 2000;
const MATRIX_DURATION_MS = 950;

const CODE_LINES = [
  'const dev = "EfrainDev";',
  'import { Astro, Three3D } from "stack";',
  'deploy("netlify.app");',
] as const;

const MATRIX_GLYPHS = ['0', '1', '{', '}', '<', '/>', '=>', ';', '()', '[]'] as const;
const FUCHSIA_HEX = '#ff1f8f';
const ELECTRIC_HEX = '#00d4ff';

interface MatrixColumn {
  x: number;
  y: number;
  speed: number;
  fontSize: number;
  color: string;
  glyphOffset: number;
  alpha: number;
}

interface MatrixPopParticle {
  x: number;
  y: number;
  vy: number;
  glyph: string;
  color: string;
  baseSize: number;
  delay: number;
  life: number;
}

function prefersReducedMotionNow(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function PreloaderMatrix() {
  const [phase, setPhase] = useState<PreloaderPhase>('idle');
  const [progress, setProgress] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [matrixOpacity, setMatrixOpacity] = useState(1);
  const [matrixScale, setMatrixScale] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);

  const totalChars = CODE_LINES.reduce((acc, line) => acc + line.length, 0);

  const markSeenAndClose = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setPhase('done');
  }, []);

  const startIntro = useCallback(() => {
    if (prefersReducedMotionNow()) {
      markSeenAndClose();
      return;
    }
    setProgress(0);
    setTypedChars(0);
    setMatrixOpacity(1);
    setMatrixScale(1);
    setPhase('crt');
  }, [markSeenAndClose]);

  // Initial launch check + replay listener
  useEffect(() => {
    const reduced = prefersReducedMotionNow();
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      seen = false;
    }

    if (!reduced && !seen) {
      startIntro();
    } else {
      setPhase('done');
    }

    const handleReplay = () => {
      startIntro();
    };

    window.addEventListener('efraindev:replay-preloader', handleReplay);
    return () => {
      window.removeEventListener('efraindev:replay-preloader', handleReplay);
    };
  }, [startIntro]);

  // Keyboard Escape support while visible
  useEffect(() => {
    if (phase !== 'crt' && phase !== 'matrix') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        markSeenAndClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, markSeenAndClose]);

  // Phase 1: 2.0s Pixel CRT typing & progress bar
  useEffect(() => {
    if (phase !== 'crt') return;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / CRT_DURATION_MS);

      setProgress(Math.round(ratio * 100));
      setTypedChars(Math.floor(ratio * totalChars));

      if (ratio < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setTypedChars(totalChars);
        setPhase('matrix');
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [phase, totalChars]);

  // Phase 2: ~0.95s Full-screen Fuchsia & Electric Blue Matrix Pop-in Canvas
  useEffect(() => {
    if (phase !== 'matrix') return;
    const canvas = canvasRef.current;
    if (!canvas) {
      markSeenAndClose();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      markSeenAndClose();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const columnWidth = width < 640 ? 28 : 34;
    const columnCount = Math.ceil(width / columnWidth);

    const columns: MatrixColumn[] = Array.from({ length: columnCount }, (_, idx) => ({
      x: idx * columnWidth + columnWidth * 0.5,
      y: Math.random() * height * 0.45 - height * 0.2,
      speed: 220 + Math.random() * 260,
      fontSize: width < 640 ? 13 : 15,
      color: idx % 2 === 0 ? FUCHSIA_HEX : ELECTRIC_HEX,
      glyphOffset: Math.floor(Math.random() * MATRIX_GLYPHS.length),
      alpha: 0.48 + Math.random() * 0.42,
    }));

    const particleCount = width < 640 ? 28 : 48;
    const particles: MatrixPopParticle[] = Array.from({ length: particleCount }, (_, idx) => ({
      x: (0.08 + Math.random() * 0.84) * width,
      y: (0.1 + Math.random() * 0.8) * height,
      vy: -(24 + Math.random() * 52),
      glyph: MATRIX_GLYPHS[idx % MATRIX_GLYPHS.length] ?? '0',
      color: idx % 2 === 0 ? ELECTRIC_HEX : FUCHSIA_HEX,
      baseSize: (width < 640 ? 15 : 20) + Math.random() * 14,
      delay: Math.random() * 0.25,
      life: 0.45 + Math.random() * 0.4,
    }));

    const startTime = performance.now();
    let lastTime = startTime;

    const render = (now: number) => {
      const elapsed = now - startTime;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = Math.min(1, elapsed / MATRIX_DURATION_MS);

      // Gentle dark-tinted backdrop fill (smooth non-strobing trails)
      ctx.fillStyle = 'rgba(11, 13, 28, 0.28)';
      ctx.fillRect(0, 0, width, height);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Cascading Matrix columns (exclusively Fuchsia & Electric Blue)
      for (let i = 0; i < columns.length; i += 1) {
        const col = columns[i];
        if (!col) continue;

        col.y += col.speed * dt;
        const trailCount = 7;

        for (let step = 0; step < trailCount; step += 1) {
          const gy = col.y - step * (col.fontSize + 9);
          if (gy < -24 || gy > height + 24) continue;

          const glyphIndex =
            (col.glyphOffset + step + Math.floor(elapsed / 160)) % MATRIX_GLYPHS.length;
          const glyph = MATRIX_GLYPHS[glyphIndex] ?? '1';
          const fade = (1 - step / trailCount) * col.alpha * (1 - t * 0.35);

          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, fade));
          ctx.font = `600 ${col.fontSize}px "JetBrains Mono", monospace`;
          ctx.fillStyle = col.color;
          ctx.fillText(glyph, col.x, gy);
          ctx.restore();
        }

        if (col.y - trailCount * 24 > height) {
          col.y = -20;
        }
      }

      // Smooth 3D Pop-in code tokens
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!p) continue;

        const localT = (t - p.delay) / p.life;
        if (localT <= 0 || localT >= 1) continue;

        // Smooth pop-in ease without abrupt flashes
        const popScale =
          localT < 0.35
            ? 0.4 + (localT / 0.35) * 0.72
            : 1.12 - ((localT - 0.35) / 0.65) * 0.22;
        const alpha =
          localT < 0.25
            ? localT / 0.25
            : Math.max(0, 1 - (localT - 0.25) / 0.75);

        const py = p.y + p.vy * localT;
        const fontSize = Math.round(p.baseSize * popScale);

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(0.92, alpha));
        ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 12;
        ctx.fillText(p.glyph, p.x, py);
        ctx.restore();
      }

      // Smooth exit fade + gentle scale in the final 40%
      if (t > 0.58) {
        const exitRatio = (t - 0.58) / 0.42;
        const eased = exitRatio * exitRatio;
        setMatrixOpacity(Math.max(0, 1 - eased));
        setMatrixScale(1 + eased * 0.06);
      }

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(render);
      } else {
        markSeenAndClose();
      }
    };

    // Initial crisp fill
    ctx.fillStyle = '#0b0d1c';
    ctx.fillRect(0, 0, width, height);
    rafRef.current = window.requestAnimationFrame(render);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [phase, markSeenAndClose]);

  if (phase === 'idle' || phase === 'done') {
    return null;
  }

  // Compute typed lines for Phase 1
  let remaining = typedChars;
  const visibleLines = CODE_LINES.map((line) => {
    const sliceLen = Math.max(0, Math.min(line.length, remaining));
    remaining -= line.length;
    return line.slice(0, sliceLen);
  });

  const activeLineIndex = Math.min(
    CODE_LINES.length - 1,
    CODE_LINES.findIndex((line, index) => visibleLines[index]!.length < line.length) === -1
      ? CODE_LINES.length - 1
      : CODE_LINES.findIndex((line, index) => visibleLines[index]!.length < line.length)
  );

  const filledBlocks = Math.round((progress / 100) * 16);

  return (
    <div
      role="region"
      aria-label="Secuencia de inicio EfrainDev"
      style={{
        opacity: phase === 'matrix' ? matrixOpacity : 1,
        transform: phase === 'matrix' ? `scale(${matrixScale})` : 'scale(1)',
      }}
      className={cn(
        'fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden',
        'bg-[#0b0d1c] text-[#f4f5ff] transition-transform duration-150 ease-out'
      )}
    >
      {/* Always-accessible Skip Intro Button */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={markSeenAndClose}
        className={cn(
          'fixed top-5 right-5 z-[95] inline-flex min-h-11 items-center gap-2 rounded-xl',
          'border border-[#00d4ff]/45 bg-[#121633]/90 px-4 py-2.5 text-sm font-semibold text-[#f4f5ff]',
          'backdrop-blur-md transition-colors duration-150 cursor-pointer',
          'hover:border-[#ff1f8f] hover:bg-[#1a1f45]',
          'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#00d4ff]'
        )}
      >
        <span>Saltar intro</span>
        <SkipForward className="h-4 w-4 text-[#00d4ff]" aria-hidden="true" />
      </button>

      {/* Phase 1: Pixel CRT Computer + Live Code + Pixel Progress */}
      {phase === 'crt' && (
        <div className="relative z-10 flex w-full max-w-xl flex-col items-center gap-6 px-5">
          <div className="text-center">
            <p className="font-mono text-xs tracking-[0.22em] text-[#00d4ff] uppercase">
              BOOT SEQUENCE // v2.0
            </p>
            <h2
              className="mt-1 font-display text-3xl tracking-tight sm:text-4xl"
              style={{
                backgroundImage: 'linear-gradient(110deg, #ff1f8f 0%, #00d4ff 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              EFRAINDEV
            </h2>
          </div>

          {/* Crisp Pixel-Art CRT Monitor SVG + Live Terminal Viewport */}
          <div className="relative w-full max-w-[440px]">
            <svg
              viewBox="0 0 110 86"
              shapeRendering="crispEdges"
              className="h-auto w-full drop-shadow-[0_18px_40px_rgba(255,31,143,0.18)]"
              aria-hidden="true"
            >
              {/* Outer CRT Chassis */}
              <rect x="6" y="4" width="98" height="60" fill="#23284a" />
              <rect x="8" y="2" width="94" height="2" fill="#3a4275" />
              <rect x="4" y="6" width="2" height="56" fill="#171b36" />
              <rect x="104" y="6" width="2" height="56" fill="#171b36" />
              <rect x="8" y="64" width="94" height="2" fill="#171b36" />

              {/* Inner Bezel */}
              <rect x="11" y="9" width="88" height="46" fill="#151933" />
              <rect x="11" y="9" width="88" height="2" fill="#0d1024" />
              <rect x="11" y="53" width="88" height="2" fill="#323966" />

              {/* CRT Screen Glass */}
              <rect x="13" y="11" width="84" height="42" fill="#090b18" />

              {/* Pixel Screen Corner Accents */}
              <rect x="14" y="12" width="3" height="1" fill="#ff1f8f" />
              <rect x="14" y="12" width="1" height="3" fill="#ff1f8f" />
              <rect x="93" y="12" width="3" height="1" fill="#00d4ff" />
              <rect x="95" y="12" width="1" height="3" fill="#00d4ff" />

              {/* Subtle CRT Scanlines */}
              <rect x="13" y="15" width="84" height="1" fill="#141833" opacity="0.55" />
              <rect x="13" y="21" width="84" height="1" fill="#141833" opacity="0.55" />
              <rect x="13" y="27" width="84" height="1" fill="#141833" opacity="0.55" />
              <rect x="13" y="33" width="84" height="1" fill="#141833" opacity="0.55" />
              <rect x="13" y="39" width="84" height="1" fill="#141833" opacity="0.55" />
              <rect x="13" y="45" width="84" height="1" fill="#141833" opacity="0.55" />

              {/* Lower Bezel Details + Power LEDs */}
              <rect x="14" y="58" width="16" height="2" fill="#3a4275" />
              <rect x="86" y="58" width="3" height="2" fill="#ff1f8f" />
              <rect x="91" y="58" width="4" height="2" fill="#00d4ff" />

              {/* Monitor Neck & Stand */}
              <rect x="44" y="66" width="22" height="6" fill="#1a1f3d" />
              <rect x="46" y="66" width="18" height="2" fill="#0f1229" />
              <rect x="30" y="72" width="50" height="4" fill="#2a3059" />
              <rect x="28" y="76" width="54" height="2" fill="#171b36" />

              {/* Retro Pixel Keyboard */}
              <rect x="18" y="80" width="74" height="4" fill="#23284a" />
              <rect x="22" y="81" width="8" height="2" fill="#3a4275" />
              <rect x="32" y="81" width="8" height="2" fill="#3a4275" />
              <rect x="42" y="81" width="26" height="2" fill="#00d4ff" opacity="0.7" />
              <rect x="70" y="81" width="8" height="2" fill="#3a4275" />
              <rect x="80" y="81" width="8" height="2" fill="#ff1f8f" opacity="0.85" />
            </svg>

            {/* Live Typing Code Overlay aligned inside CRT screen */}
            <div
              className="pointer-events-none absolute top-[15%] right-[14%] left-[14%] flex h-[45%] flex-col justify-center gap-1.5 px-2.5 font-mono text-[10px] leading-snug sm:gap-2 sm:px-3 sm:text-xs"
              aria-live="off"
            >
              {visibleLines.map((lineText, idx) => {
                const isCurrent = idx === activeLineIndex;
                return (
                  <div
                    key={CODE_LINES[idx]}
                    className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap"
                  >
                    <span className="shrink-0 text-[#ff1f8f]">{idx + 1}</span>
                    <span className={idx === 1 ? 'text-[#00d4ff]' : 'text-[#eef0ff]'}>
                      {lineText}
                    </span>
                    {isCurrent && (
                      <span
                        className="inline-block h-3.5 w-2 shrink-0 bg-[#ff1f8f] animate-pulse"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pixelated Progress Bar 0% -> 100% */}
          <div className="w-full max-w-[380px] space-y-2">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[#a5add8]">Compilando arquitectura 3D...</span>
              <span className="font-semibold text-[#00d4ff] tabular-nums">{progress}%</span>
            </div>

            <div
              role="progressbar"
              aria-label="Progreso de inicialización"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="grid grid-cols-16 gap-1 rounded-md border border-[#2d3461] bg-[#10142b] p-1.5"
            >
              {Array.from({ length: 16 }).map((_, idx) => {
                const isFilled = idx < filledBlocks;
                const isElectric = idx >= 8;
                return (
                  <span
                    key={idx}
                    className={cn(
                      'h-3 rounded-[2px] transition-colors duration-75',
                      isFilled
                        ? isElectric
                          ? 'bg-[#00d4ff]'
                          : 'bg-[#ff1f8f]'
                        : 'bg-[#1b2144]'
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Phase 2: Full-Screen Matrix Pop-In Canvas */}
      {phase === 'matrix' && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 h-full w-full"
        />
      )}
    </div>
  );
}

export default PreloaderMatrix;
