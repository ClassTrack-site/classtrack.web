import React from 'react';
import { cn } from '@/shared/utils/cn';

export interface SegmentOption<T extends string | number> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

interface SegmentedControlProps<T extends string | number> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  size?: 'sm' | 'md';
}

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  className,
  size = 'md',
}: SegmentedControlProps<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        'relative flex items-center p-1 bg-surface-muted/85 rounded-[10px] select-none',
        size === 'sm' ? 'h-9 text-xs' : 'h-10 text-[12px]',
        className,
      )}
    >
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative flex-1 flex items-center justify-center gap-1.5 h-full px-3 rounded-[8px] transition-all duration-200 cursor-pointer whitespace-nowrap',
              isSelected
                ? 'bg-surface text-text-primary font-semibold shadow-control-active'
                : 'text-text-body hover:text-text-primary font-medium',
            )}
          >
            {option.icon && (
              <span className={cn('shrink-0', isSelected ? 'text-primary' : 'text-text-secondary')}>
                {option.icon}
              </span>
            )}
            <span className="truncate">{option.label}</span>
            {option.badge !== undefined && (
              <span
                className={cn(
                  'ml-1 px-1.5 py-0.5 text-[10px] rounded-[6px] font-semibold',
                  isSelected
                    ? 'bg-primary-soft text-primary-hover'
                    : 'bg-surface text-text-secondary',
                )}
              >
                {option.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
