import React from 'react';
import { cn } from '@/shared/utils/cn';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'subtle'
    | 'outline'
    | 'ghost'
    | 'danger'
    | 'danger-soft'
    | 'glass';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  pill?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      pill = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 select-none cursor-pointer';

    const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
      primary: 'bg-primary hover:bg-primary-hover active:bg-primary-active text-on-primary',
      secondary: 'bg-primary-soft hover:bg-primary-soft-hover text-primary-hover',
      subtle: 'bg-surface-subtle hover:bg-surface-muted text-primary',
      outline:
        'bg-surface border border-border-control hover:bg-surface-subtle text-text-body',
      ghost: 'bg-transparent hover:bg-surface-subtle text-text-body',
      danger: 'bg-danger hover:bg-danger-vivid text-on-primary',
      'danger-soft': 'bg-danger-soft hover:bg-danger-soft/80 text-danger',
      glass: 'ios-glass border border-border-subtle text-text-primary hover:bg-surface',
    };

    const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
      sm: 'h-9 px-3.5 text-xs rounded-[10px] gap-1.5',
      md: 'h-10 px-4 text-[13px] rounded-[10px] gap-2',
      lg: 'h-12 px-5 text-sm rounded-[12px] gap-2',
      icon: 'h-9 w-9 p-0 rounded-[10px]',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          pill && 'rounded-full',
          className,
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-current" aria-hidden="true" />
        ) : (
          <>
            {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
