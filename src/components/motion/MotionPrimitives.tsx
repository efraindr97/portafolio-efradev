import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type SpringOptions,
} from 'motion/react';
import { cn } from '@/lib/utils';

/* ==========================================================================
   Shared Helpers
   ========================================================================== */

function useIsCoarsePointer(): boolean {
  const [isCoarse, setIsCoarse] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(pointer: coarse)');
    setIsCoarse(mql.matches);
    const onChange = (event: MediaQueryListEvent) => setIsCoarse(event.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isCoarse;
}

const DEFAULT_SPRING: SpringOptions = {
  stiffness: 260,
  damping: 24,
  mass: 0.6,
};

/* ==========================================================================
   1. Tilt
   3D pointer tilt with perspective. Automatically disabled under
   prefers-reduced-motion or coarse/touch pointers.
   ========================================================================== */

export interface TiltProps {
  children: ReactNode;
  className?: string;
  rotationFactor?: number;
  perspective?: number;
  isReverse?: boolean;
  springOptions?: SpringOptions;
}

export function Tilt({
  children,
  className,
  rotationFactor = 8,
  perspective = 1000,
  isReverse = false,
  springOptions = DEFAULT_SPRING,
}: TiltProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();
  const isDisabled = Boolean(prefersReducedMotion) || isCoarsePointer;

  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, springOptions);
  const springY = useSpring(y, springOptions);

  const direction = isReverse ? -1 : 1;
  const rotateX = useTransform(
    springY,
    [-0.5, 0.5],
    [rotationFactor * direction, -rotationFactor * direction]
  );
  const rotateY = useTransform(
    springX,
    [-0.5, 0.5],
    [-rotationFactor * direction, rotationFactor * direction]
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (isDisabled || event.pointerType !== 'mouse' || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
      const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;
      x.set(normalizedX);
      y.set(normalizedY);
    },
    [isDisabled, x, y]
  );

  const handlePointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  if (isDisabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective }} className={cn('relative', className)}>
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ==========================================================================
   2. Spotlight
   Fuchsia / Electric Blue luminous radial spotlight tracking the pointer
   within its parent surface (parent should have `relative overflow-hidden`).
   ========================================================================== */

export type SpotlightTone = 'fuchsia' | 'electric' | 'dual';

export interface SpotlightProps {
  className?: string;
  size?: number;
  tone?: SpotlightTone;
  springOptions?: SpringOptions;
}

const spotlightGradientMap: Record<SpotlightTone, string> = {
  fuchsia:
    'radial-gradient(circle at center, color-mix(in oklch, var(--brand-fuchsia) 26%, transparent) 0%, transparent 70%)',
  electric:
    'radial-gradient(circle at center, color-mix(in oklch, var(--brand-electric) 26%, transparent) 0%, transparent 70%)',
  dual: 'radial-gradient(circle at center, color-mix(in oklch, var(--brand-fuchsia) 22%, transparent) 0%, color-mix(in oklch, var(--brand-electric) 14%, transparent) 42%, transparent 72%)',
};

export function Spotlight({
  className,
  size = 260,
  tone = 'dual',
  springOptions = { stiffness: 300, damping: 32, mass: 0.5 },
}: SpotlightProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-size);
  const mouseY = useMotionValue(-size);

  const springX = useSpring(mouseX, springOptions);
  const springY = useSpring(mouseY, springOptions);

  const left = useMotionTemplate`calc(${springX}px - ${size / 2}px)`;
  const top = useMotionTemplate`calc(${springY}px - ${size / 2}px)`;

  useEffect(() => {
    if (prefersReducedMotion || isCoarsePointer) return;
    const parent = containerRef.current?.parentElement;
    if (!parent) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = parent.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
      setIsVisible(true);
    };

    const handleLeave = () => {
      setIsVisible(false);
    };

    parent.addEventListener('pointermove', handleMove);
    parent.addEventListener('pointerleave', handleLeave);

    return () => {
      parent.removeEventListener('pointermove', handleMove);
      parent.removeEventListener('pointerleave', handleLeave);
    };
  }, [prefersReducedMotion, isCoarsePointer, mouseX, mouseY]);

  if (prefersReducedMotion || isCoarsePointer) {
    return null;
  }

  return (
    <motion.div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute rounded-full transition-opacity duration-300',
        isVisible ? 'opacity-100' : 'opacity-0',
        className
      )}
      style={{
        width: size,
        height: size,
        left,
        top,
        backgroundImage: spotlightGradientMap[tone],
      }}
    />
  );
}

/* ==========================================================================
   3. Magnetic
   Subtle pointer attraction for primary CTAs.
   ========================================================================== */

export interface MagneticProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  range?: number;
  springOptions?: SpringOptions;
}

export function Magnetic({
  children,
  className,
  intensity = 0.22,
  range = 96,
  springOptions = { stiffness: 280, damping: 20, mass: 0.4 },
}: MagneticProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();
  const isDisabled = Boolean(prefersReducedMotion) || isCoarsePointer;

  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, springOptions);
  const springY = useSpring(y, springOptions);

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (isDisabled || event.pointerType !== 'mouse' || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = event.clientX - centerX;
      const deltaY = event.clientY - centerY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance <= range) {
        const pull = 1 - distance / range;
        x.set(deltaX * intensity * (0.5 + pull * 0.5));
        y.set(deltaY * intensity * (0.5 + pull * 0.5));
      } else {
        x.set(0);
        y.set(0);
      }
    },
    [isDisabled, intensity, range, x, y]
  );

  const handlePointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  if (isDisabled) {
    return <div className={cn('inline-block', className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      className={cn('inline-block will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   4. InView
   Fallback / complement scroll reveal using motion.div + viewport observer.
   ========================================================================== */

export interface InViewProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  once?: boolean;
  amount?: number | 'some' | 'all';
}

export function InView({
  children,
  className,
  delay = 0,
  duration = 0.45,
  yOffset = 20,
  once = true,
  amount = 0.15,
}: InViewProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   5. TextScramble
   Terminal/code character decode effect compatible with Bitcount Grid Double
   or JetBrains Mono. Renders immediately when prefers-reduced-motion is on.
   ========================================================================== */

export type TextScrambleElement = 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div';

export interface TextScrambleProps {
  children: string;
  as?: TextScrambleElement;
  className?: string;
  duration?: number;
  speed?: number;
  characterSet?: string;
  trigger?: boolean;
  onScrambleComplete?: () => void;
}

const DEFAULT_CHARACTER_SET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-<>[]#';

export function TextScramble({
  children,
  as: Component = 'span',
  className,
  duration = 0.7,
  speed = 35,
  characterSet = DEFAULT_CHARACTER_SET,
  trigger = true,
  onScrambleComplete,
}: TextScrambleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(children);
  const completeRef = useRef(onScrambleComplete);

  useEffect(() => {
    completeRef.current = onScrambleComplete;
  }, [onScrambleComplete]);

  useEffect(() => {
    if (!trigger || prefersReducedMotion) {
      setDisplayText(children);
      if (trigger && prefersReducedMotion) {
        completeRef.current?.();
      }
      return;
    }

    const totalSteps = Math.max(1, Math.round((duration * 1000) / speed));
    let step = 0;

    const intervalId = window.setInterval(() => {
      step += 1;
      const progress = step / totalSteps;

      if (progress >= 1) {
        window.clearInterval(intervalId);
        setDisplayText(children);
        completeRef.current?.();
        return;
      }

      const revealedCount = Math.floor(progress * children.length);
      let nextText = '';

      for (let i = 0; i < children.length; i += 1) {
        const char = children[i] ?? '';
        if (char === ' ' || char === '\n') {
          nextText += char;
        } else if (i < revealedCount) {
          nextText += char;
        } else {
          const randomIndex = Math.floor(Math.random() * characterSet.length);
          nextText += characterSet[randomIndex] ?? char;
        }
      }

      setDisplayText(nextText);
    }, speed);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [children, duration, speed, characterSet, trigger, prefersReducedMotion]);

  return (
    <Component className={className} aria-label={children}>
      <span aria-hidden="true">{displayText}</span>
    </Component>
  );
}

/* ==========================================================================
   6. ScrollProgress
   Fixed top scroll progress bar with Fuchsia -> Electric Blue gradient.
   Uses GPU-composited scaleX only.
   ========================================================================== */

export interface ScrollProgressProps {
  className?: string;
  height?: number;
  springOptions?: SpringOptions;
}

export function ScrollProgress({
  className,
  height = 3,
  springOptions = { stiffness: 220, damping: 30, restDelta: 0.001 },
}: ScrollProgressProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, springOptions);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
        height,
        backgroundImage:
          'linear-gradient(90deg, var(--brand-fuchsia) 0%, var(--brand-electric) 100%)',
      }}
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-50 origin-left will-change-transform',
        className
      )}
    />
  );
}

/* ==========================================================================
   7. BorderTrail
   Subtle luminous energy trail gliding around the border of highlighted cards
   or badges. Automatically omitted when prefers-reduced-motion is active.
   ========================================================================== */

export interface BorderTrailProps {
  className?: string;
  size?: number;
  duration?: number;
  delay?: number;
  tone?: SpotlightTone;
}

const borderTrailColorMap: Record<SpotlightTone, string> = {
  fuchsia:
    'radial-gradient(circle at center, var(--brand-fuchsia) 0%, transparent 70%)',
  electric:
    'radial-gradient(circle at center, var(--brand-electric) 0%, transparent 70%)',
  dual: 'linear-gradient(90deg, var(--brand-fuchsia) 0%, var(--brand-electric) 100%)',
};

export function BorderTrail({
  className,
  size = 72,
  duration = 6,
  delay = 0,
  tone = 'dual',
}: BorderTrailProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  const maskStyle: CSSProperties = {
    maskClip: 'padding-box, border-box',
    WebkitMaskClip: 'padding-box, border-box',
    maskComposite: 'exclude',
    WebkitMaskComposite: 'xor',
    maskImage:
      'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
    WebkitMaskImage:
      'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
  };

  return (
    <div
      aria-hidden="true"
      style={maskStyle}
      className="pointer-events-none absolute inset-0 rounded-[inherit] border-[1.5px] border-transparent"
    >
      <motion.div
        className={cn('absolute aspect-square opacity-85', className)}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          backgroundImage: borderTrailColorMap[tone],
          filter: 'blur(4px)',
        }}
        animate={{
          offsetDistance: ['0%', '100%'],
        }}
        transition={{
          repeat: Infinity,
          duration,
          delay,
          ease: 'linear',
        }}
      />
    </div>
  );
}
