import React from 'react';
import { cn } from '@/shared/utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  tone?: 'surface' | 'subtle' | 'primary' | 'soft-blue';
}

export function Card({
  className,
  glass = false,
  tone = 'surface',
  children,
  ...props
}: CardProps) {
  const tones = {
    surface: 'bg-surface border border-border/80',
    subtle: 'bg-surface-subtle border border-border/60',
    primary: 'bg-primary text-on-primary border border-primary',
    'soft-blue': 'bg-hero-soft border border-primary-subtle-border/40',
  };

  return (
    <div
      className={cn(
        'rounded-[18px] p-5 sm:p-6 transition-all duration-200',
        glass ? 'ios-glass border border-border-subtle/60' : tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface InsetGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  footer?: string;
}

export function InsetGroup({
  title,
  footer,
  className,
  children,
  ...props
}: InsetGroupProps) {
  return (
    <div className={cn('w-full my-3', className)} {...props}>
      {title && (
        <h3 className="px-1 mb-2 text-[10px] font-semibold text-text-secondary uppercase tracking-wider">
          {title}
        </h3>
      )}
      <div className="bg-surface rounded-[18px] border border-border/80 overflow-hidden divide-y divide-border-subtle">
        {children}
      </div>
      {footer && <p className="px-1 mt-2 text-xs text-text-secondary">{footer}</p>}
    </div>
  );
}

interface InsetItemProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  iconBg?: string;
  title: string;
  subtitle?: string;
  trailing?: React.ReactNode;
  clickable?: boolean;
  onClick?: () => void;
}

export function InsetItem({
  icon,
  iconBg = 'bg-primary-soft text-primary-hover',
  title,
  subtitle,
  trailing,
  clickable = false,
  onClick,
  className,
  onKeyDown,
  ...props
}: InsetItemProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (
      clickable &&
      onClick &&
      e.target === e.currentTarget &&
      (e.key === 'Enter' || e.key === ' ')
    ) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onClick={clickable ? onClick : undefined}
      onKeyDown={clickable ? handleKeyDown : onKeyDown}
      className={cn(
        'flex items-center justify-between gap-3 px-4 py-3.5 transition-colors',
        clickable &&
          'cursor-pointer hover:bg-primary-tint active:bg-primary-soft/50 focus-visible:outline-2 focus-visible:outline-primary',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {icon && (
          <div
            className={cn(
              'h-9 w-9 rounded-[10px] flex items-center justify-center shrink-0 text-sm font-semibold',
              iconBg,
            )}
          >
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-text-primary truncate">{title}</p>
          {subtitle && (
            <p className="text-[11px] text-text-secondary truncate mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      {trailing && <div className="shrink-0 flex items-center">{trailing}</div>}
    </div>
  );
}
