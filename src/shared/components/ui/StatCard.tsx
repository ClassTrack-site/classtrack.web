import React from 'react';
import { cn } from '@/shared/utils/cn';

interface StatCardProps {
  label: string;
  value: React.ReactNode;
  caption?: string;
  highlighted?: boolean;
  valueTone?: 'default' | 'success' | 'warning' | 'danger' | 'primary';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  caption,
  highlighted = false,
  valueTone = 'default',
  className,
}) => {
  const valueColors: Record<NonNullable<StatCardProps['valueTone']>, string> = {
    default: 'text-text-primary',
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
    primary: 'text-primary',
  };

  return (
    <div
      className={cn(
        'rounded-[18px] px-5 py-4.5 flex flex-col justify-between min-h-[132px] border transition-colors',
        highlighted
          ? 'bg-primary border-primary text-on-primary'
          : 'bg-surface border-border/80',
        className,
      )}
    >
      <p
        className={cn(
          'text-[13px] font-medium leading-snug',
          highlighted ? 'text-on-primary-soft' : 'text-text-secondary',
        )}
      >
        {label}
      </p>
      <div
        className={cn(
          'text-[28px] sm:text-[34px] font-semibold tracking-tight leading-tight tabular-nums my-2',
          highlighted ? 'text-on-primary' : valueColors[valueTone],
        )}
      >
        {value}
      </div>
      {caption && (
        <p
          className={cn(
            'text-[11px] leading-snug',
            highlighted ? 'text-on-primary-soft' : 'text-text-secondary',
          )}
        >
          {caption}
        </p>
      )}
    </div>
  );
};
