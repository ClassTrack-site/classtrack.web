import React from 'react';
import { cn } from '@/shared/utils/cn';

export type BadgeVariant =
  | 'present'
  | 'success'
  | 'late'
  | 'absent'
  | 'excused'
  | 'purple'
  | 'not_registered'
  | 'cancelled'
  | 'sky'
  | 'neutral'
  | 'warning';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
}

export function Badge({
  className,
  variant = 'neutral',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const variants: Record<BadgeVariant, { bg: string; text: string; dotColor: string }> = {
    present: {
      bg: 'bg-success-soft',
      text: 'text-success',
      dotColor: 'bg-success',
    },
    success: {
      bg: 'bg-success-soft',
      text: 'text-success',
      dotColor: 'bg-success',
    },
    late: {
      bg: 'bg-warning-soft',
      text: 'text-warning',
      dotColor: 'bg-warning',
    },
    warning: {
      bg: 'bg-warning-soft',
      text: 'text-warning',
      dotColor: 'bg-warning',
    },
    absent: {
      bg: 'bg-danger-soft',
      text: 'text-danger',
      dotColor: 'bg-danger',
    },
    cancelled: {
      bg: 'bg-danger-soft',
      text: 'text-danger',
      dotColor: 'bg-danger',
    },
    excused: {
      bg: 'bg-purple-soft',
      text: 'text-purple',
      dotColor: 'bg-purple',
    },
    purple: {
      bg: 'bg-purple-soft',
      text: 'text-purple',
      dotColor: 'bg-purple',
    },
    sky: {
      bg: 'bg-primary-soft',
      text: 'text-primary-hover',
      dotColor: 'bg-primary',
    },
    not_registered: {
      bg: 'bg-surface-subtle',
      text: 'text-text-secondary',
      dotColor: 'bg-text-muted',
    },
    neutral: {
      bg: 'bg-surface-subtle',
      text: 'text-text-secondary',
      dotColor: 'bg-text-muted',
    },
  };

  const selected = variants[variant];
  const sizeStyles =
    size === 'sm' ? 'px-2.5 py-0.5 text-[11px] gap-1' : 'px-2.5 py-1 text-[11px] gap-1.5';

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-[8px] select-none whitespace-nowrap',
        selected.bg,
        selected.text,
        sizeStyles,
        className,
      )}
      {...props}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full shrink-0', selected.dotColor)} />}
      {children}
    </span>
  );
}
