import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  compact?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, label, error, hint, leftIcon, rightIcon, id, type, compact = false, ...props },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || props.name;
    const isPasswordToggleable = type === 'password' && !rightIcon;
    const resolvedType = isPasswordToggleable && showPassword ? 'text' : type;
    const hasRightElement = Boolean(rightIcon) || isPasswordToggleable;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium text-text-body mb-1.5"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute left-3.5 text-text-secondary pointer-events-none flex items-center">
              {leftIcon}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            type={resolvedType}
            className={cn(
              'w-full px-3.5 bg-input-surface hover:bg-surface focus:bg-surface text-text-primary rounded-[11px] border border-border-strong focus:border-primary focus:ring-3 focus:ring-focus-ring transition-all outline-hidden placeholder:text-text-secondary/80 font-normal',
              compact ? 'h-[40px] text-[12px]' : 'h-[46px] text-[14px]',
              leftIcon && 'pl-10',
              hasRightElement && 'pr-10',
              error && 'border-danger focus:border-danger focus:ring-danger/15 bg-danger-soft/40',
              className,
            )}
            {...props}
          />
          {rightIcon ? (
            <span className="absolute right-3.5 text-text-secondary flex items-center">
              {rightIcon}
            </span>
          ) : (
            isPasswordToggleable && (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                aria-pressed={showPassword}
                className="absolute right-2.5 h-8 w-8 rounded-[8px] text-text-secondary hover:text-text-primary focus:outline-hidden focus-visible:text-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )
          )}
        </div>
        {hint && !error && <p className="mt-1.5 text-[11px] text-text-secondary">{hint}</p>}
        {error && <p className="mt-1.5 text-xs text-danger font-medium">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';
