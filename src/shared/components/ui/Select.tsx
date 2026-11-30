import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options?: SelectOption[];
  variant?: 'filter' | 'form';
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, children, id, variant = 'form', ...props }, ref) => {
    const selectId = id || props.name;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="block text-xs font-medium text-text-body mb-1.5">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          <select
            id={selectId}
            ref={ref}
            className={cn(
              'w-full px-3.5 pr-9 transition-all outline-hidden appearance-none cursor-pointer focus:border-primary focus:ring-3 focus:ring-focus-ring',
              variant === 'filter'
                ? 'h-[42px] bg-surface border border-border-control rounded-[10px] text-[12px] font-normal text-text-body'
                : 'h-[44px] bg-input-surface hover:bg-surface focus:bg-surface border border-border-strong rounded-[11px] text-[13px] font-normal text-text-primary',
              error && 'border-danger focus:border-danger focus:ring-danger/15 bg-danger-soft/40',
              className,
            )}
            {...props}
          >
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>
          <ChevronDown
            className="h-4 w-4 text-text-secondary pointer-events-none absolute right-3"
            aria-hidden="true"
          />
        </div>
        {error && <p className="mt-1.5 text-xs text-danger font-medium">{error}</p>}
      </div>
    );
  },
);

Select.displayName = 'Select';
