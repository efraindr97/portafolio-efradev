import {
  useId,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Inbox,
  Info,
  Loader2,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* ==========================================================================
   WMButton
   Consistent button & link-button with full Light/Dark parity and states
   (hover, focus-visible, active, disabled, loading). Min target >= 40px.
   ========================================================================== */

export type WMButtonVariant = 'primary' | 'secondary' | 'ghost' | 'electric';
export type WMButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface WMButtonBaseProps {
  variant?: WMButtonVariant;
  size?: WMButtonSize;
  isLoading?: boolean;
  loadingLabel?: string;
  className?: string;
  children?: ReactNode;
}

export type WMButtonAsButtonProps = WMButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof WMButtonBaseProps> & {
    as?: 'button';
  };

export type WMButtonAsAnchorProps = WMButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof WMButtonBaseProps> & {
    as: 'a';
    disabled?: boolean;
  };

export type WMButtonProps = WMButtonAsButtonProps | WMButtonAsAnchorProps;

const buttonVariantClasses: Record<WMButtonVariant, string> = {
  primary: cn(
    'bg-brand-fuchsia text-brand-fuchsia-fg border border-transparent',
    'shadow-[var(--shadow-sm)]',
    'hover:bg-brand-fuchsia-hover hover:shadow-[var(--shadow-glow-fuchsia)]',
    'active:scale-[0.98]'
  ),
  electric: cn(
    'bg-brand-electric text-brand-electric-fg border border-transparent',
    'shadow-[var(--shadow-sm)]',
    'hover:bg-brand-electric-hover hover:shadow-[var(--shadow-glow-electric)]',
    'active:scale-[0.98]'
  ),
  secondary: cn(
    'bg-surface text-ink border border-border-strong',
    'shadow-[var(--shadow-sm)]',
    'hover:bg-subtle hover:border-brand-fuchsia-text',
    'active:scale-[0.98]'
  ),
  ghost: cn(
    'bg-transparent text-ink border border-transparent',
    'hover:bg-subtle hover:text-ink',
    'active:scale-[0.98]'
  ),
};

const buttonSizeClasses: Record<WMButtonSize, string> = {
  sm: 'min-h-10 px-4 py-2 text-[var(--text-sm)] rounded-[var(--radius-md)] gap-2',
  md: 'min-h-11 px-5 py-2.5 text-[var(--text-sm)] rounded-[var(--radius-lg)] gap-2',
  lg: 'min-h-12 px-6 py-3 text-[var(--text-body)] rounded-[var(--radius-lg)] gap-2.5',
  icon: 'min-h-10 min-w-10 h-10 w-10 p-0 rounded-[var(--radius-md)]',
};

export function WMButton(props: WMButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    loadingLabel,
    className,
    children,
  } = props;

  const isDisabled = Boolean(props.disabled) || isLoading;

  const sharedClassName = cn(
    'inline-flex items-center justify-center font-semibold leading-none select-none',
    'transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150',
    'cursor-pointer',
    buttonVariantClasses[variant],
    buttonSizeClasses[size],
    isDisabled && 'opacity-55 pointer-events-none cursor-not-allowed',
    className
  );

  const content = (
    <>
      {isLoading && (
        <Loader2
          className="h-4 w-4 shrink-0 motion-safe:animate-spin"
          aria-hidden="true"
        />
      )}
      {isLoading && loadingLabel ? (
        <span>{loadingLabel}</span>
      ) : (
        children
      )}
    </>
  );

  if (props.as === 'a') {
    const {
      as: _as,
      variant: _v,
      size: _s,
      isLoading: _l,
      loadingLabel: _ll,
      disabled: _d,
      className: _c,
      children: _ch,
      onClick,
      tabIndex,
      ...anchorRest
    } = props;

    return (
      <a
        {...anchorRest}
        className={sharedClassName}
        aria-disabled={isDisabled || undefined}
        aria-busy={isLoading || undefined}
        tabIndex={isDisabled ? -1 : tabIndex}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
      >
        {content}
      </a>
    );
  }

  const {
    as: _as,
    variant: _v,
    size: _s,
    isLoading: _l,
    loadingLabel: _ll,
    disabled: _d,
    className: _c,
    children: _ch,
    type = 'button',
    ...buttonRest
  } = props;

  return (
    <button
      {...buttonRest}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={sharedClassName}
    >
      {content}
    </button>
  );
}

/* ==========================================================================
   WMBadge
   Semantic pill tags with WCAG AA contrast in both Light & Dark modes.
   ========================================================================== */

export type WMBadgeVariant =
  | 'fuchsia'
  | 'electric'
  | 'neutral'
  | 'success'
  | 'error';

export interface WMBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: WMBadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
}

const badgeVariantClasses: Record<WMBadgeVariant, string> = {
  fuchsia:
    'bg-brand-fuchsia-soft text-brand-fuchsia-text border-[color-mix(in_oklch,var(--brand-fuchsia)_28%,transparent)]',
  electric:
    'bg-brand-electric-soft text-brand-electric-text border-[color-mix(in_oklch,var(--brand-electric)_28%,transparent)]',
  neutral: 'bg-subtle text-ink-secondary border-border-subtle',
  success:
    'bg-state-success-bg text-state-success border-[color-mix(in_oklch,var(--state-success)_28%,transparent)]',
  error:
    'bg-state-error-bg text-state-error border-[color-mix(in_oklch,var(--state-error)_28%,transparent)]',
};

const badgeDotClasses: Record<WMBadgeVariant, string> = {
  fuchsia: 'bg-brand-fuchsia-text',
  electric: 'bg-brand-electric-text',
  neutral: 'bg-ink-muted',
  success: 'bg-state-success',
  error: 'bg-state-error',
};

export function WMBadge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  className,
  children,
  ...rest
}: WMBadgeProps) {
  return (
    <span
      {...rest}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border font-mono font-medium leading-none tracking-[var(--tracking-wide)]',
        size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs',
        badgeVariantClasses[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn('h-1.5 w-1.5 rounded-full shrink-0', badgeDotClasses[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

/* ==========================================================================
   WMCard
   Clean Watermelon surface container — restrained borders, no clutter.
   ========================================================================== */

export interface WMCardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article' | 'section';
  elevated?: boolean;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const cardPaddingClasses: Record<NonNullable<WMCardProps['padding']>, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function WMCard({
  as: Component = 'div',
  elevated = false,
  interactive = false,
  padding = 'md',
  className,
  children,
  ...rest
}: WMCardProps) {
  return (
    <Component
      {...rest}
      className={cn(
        'rounded-[var(--radius-xl)] border border-border-subtle',
        elevated
          ? 'bg-elevated shadow-[var(--shadow-md)]'
          : 'bg-surface shadow-[var(--shadow-sm)]',
        interactive &&
          'transition-[border-color,box-shadow,transform] duration-200 hover:border-border-strong hover:shadow-[var(--shadow-md)] motion-safe:hover:-translate-y-0.5',
        cardPaddingClasses[padding],
        className
      )}
    >
      {children}
    </Component>
  );
}

/* ==========================================================================
   WMSkeleton
   Accessible loading placeholders with reduced-motion-safe shimmer.
   ========================================================================== */

export interface WMSkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'rect' | 'circle';
  lines?: number;
}

export function WMSkeleton({
  variant = 'rect',
  lines = 1,
  className,
  ...rest
}: WMSkeletonProps) {
  if (variant === 'text' && lines > 1) {
    return (
      <div
        {...rest}
        aria-hidden="true"
        className={cn('flex flex-col gap-2.5', className)}
      >
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={cn(
              'wm-skeleton h-4',
              index === lines - 1 ? 'w-3/4' : 'w-full'
            )}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      {...rest}
      aria-hidden="true"
      className={cn(
        'wm-skeleton',
        variant === 'circle' && 'rounded-full',
        variant === 'text' && 'h-4 w-full',
        variant === 'rect' && 'h-24 w-full',
        className
      )}
    />
  );
}

/* ==========================================================================
   WMEmptyState
   Structured empty state with icon, title, message, and optional CTA.
   ========================================================================== */

export interface WMEmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function WMEmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...rest
}: WMEmptyStateProps) {
  return (
    <div
      {...rest}
      role="status"
      className={cn(
        'flex flex-col items-center justify-center text-center',
        'rounded-[var(--radius-xl)] border border-dashed border-border-strong bg-surface/60',
        'px-6 py-12 gap-4',
        className
      )}
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-subtle text-ink-secondary"
        aria-hidden="true"
      >
        {icon ?? <Inbox className="h-5 w-5" />}
      </div>
      <div className="max-w-md space-y-1.5">
        <h3 className="text-base font-semibold text-ink">{title}</h3>
        <p className="text-[var(--text-sm)] text-ink-muted">{description}</p>
      </div>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}

/* ==========================================================================
   WMStatusBanner
   Accessible feedback banner (success | error | info) — always icon + text,
   never color alone. Uses role="alert" for errors and role="status" otherwise.
   ========================================================================== */

export type WMStatusBannerVariant = 'success' | 'error' | 'info';

export interface WMStatusBannerProps extends HTMLAttributes<HTMLDivElement> {
  variant: WMStatusBannerVariant;
  title?: string;
  message?: string;
  onDismiss?: () => void;
  dismissLabel?: string;
}

const bannerConfig: Record<
  WMStatusBannerVariant,
  {
    container: string;
    role: 'status' | 'alert';
    live: 'polite' | 'assertive';
    Icon: typeof CheckCircle2;
  }
> = {
  success: {
    container:
      'bg-state-success-bg text-state-success border-[color-mix(in_oklch,var(--state-success)_32%,transparent)]',
    role: 'status',
    live: 'polite',
    Icon: CheckCircle2,
  },
  error: {
    container:
      'bg-state-error-bg text-state-error border-[color-mix(in_oklch,var(--state-error)_34%,transparent)]',
    role: 'alert',
    live: 'assertive',
    Icon: AlertCircle,
  },
  info: {
    container:
      'bg-brand-electric-soft text-brand-electric-text border-[color-mix(in_oklch,var(--brand-electric)_32%,transparent)]',
    role: 'status',
    live: 'polite',
    Icon: Info,
  },
};

export function WMStatusBanner({
  variant,
  title,
  message,
  onDismiss,
  dismissLabel = 'Cerrar aviso',
  className,
  children,
  ...rest
}: WMStatusBannerProps) {
  const { container, role, live, Icon } = bannerConfig[variant];

  return (
    <div
      {...rest}
      role={role}
      aria-live={live}
      className={cn(
        'flex items-start gap-3 rounded-[var(--radius-lg)] border px-4 py-3.5 text-[var(--text-sm)]',
        container,
        className
      )}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-0.5">
        {title && <p className="font-semibold leading-snug">{title}</p>}
        {message && <p className="text-ink-secondary leading-relaxed">{message}</p>}
        {children}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-current hover:bg-subtle/60 cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/* ==========================================================================
   WMField
   Accessible input & textarea with bound <label htmlFor>, aria-invalid,
   aria-describedby, hint text, and icon-backed error feedback.
   ========================================================================== */

interface WMFieldBaseProps {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export type WMFieldInputProps = WMFieldBaseProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof WMFieldBaseProps> & {
    as?: 'input';
  };

export type WMFieldTextareaProps = WMFieldBaseProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, keyof WMFieldBaseProps> & {
    as: 'textarea';
  };

export type WMFieldProps = WMFieldInputProps | WMFieldTextareaProps;

export function WMField(props: WMFieldProps) {
  const generatedId = useId();
  const fieldId = props.id ?? `wm-field-${generatedId}`;
  const hintId = props.hint ? `${fieldId}-hint` : undefined;
  const errorId = props.error ? `${fieldId}-error` : undefined;

  const describedBy =
    [props['aria-describedby'], hintId, errorId].filter(Boolean).join(' ') ||
    undefined;

  const hasError = Boolean(props.error);

  const controlClassName = cn(
    'w-full rounded-[var(--radius-md)] border bg-surface px-4 py-2.5 text-[var(--text-body)] text-ink',
    'placeholder:text-ink-muted',
    'transition-[border-color,box-shadow,background-color] duration-150',
    'hover:border-border-strong',
    'disabled:opacity-55 disabled:cursor-not-allowed disabled:bg-subtle',
    hasError
      ? 'border-state-error focus-visible:outline-state-error'
      : 'border-border-subtle',
    props.as === 'textarea' ? 'min-h-32 resize-y' : 'min-h-11',
    props.className
  );

  const renderControl = () => {
    if (props.as === 'textarea') {
      const {
        as: _as,
        id: _id,
        label: _label,
        hint: _hint,
        error: _error,
        containerClassName: _cc,
        className: _cn,
        'aria-describedby': _ad,
        ...textareaRest
      } = props;

      return (
        <textarea
          {...textareaRest}
          id={fieldId}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={controlClassName}
        />
      );
    }

    const {
      as: _as,
      id: _id,
      label: _label,
      hint: _hint,
      error: _error,
      containerClassName: _cc,
      className: _cn,
      'aria-describedby': _ad,
      ...inputRest
    } = props;

    return (
      <input
        {...inputRest}
        id={fieldId}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        className={controlClassName}
      />
    );
  };

  return (
    <div className={cn('flex flex-col gap-2', props.containerClassName)}>
      <label
        htmlFor={fieldId}
        className="text-[var(--text-sm)] font-semibold text-ink leading-snug"
      >
        {props.label}
        {props.required && (
          <span
            className="ml-1 text-brand-fuchsia-text"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      {renderControl()}

      {props.hint && !hasError && (
        <p id={hintId} className="text-xs text-ink-muted leading-normal">
          {props.hint}
        </p>
      )}

      {hasError && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-state-error leading-normal"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{props.error}</span>
        </p>
      )}
    </div>
  );
}
