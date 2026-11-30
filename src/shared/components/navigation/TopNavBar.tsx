import React from 'react';
import { cn } from '@/shared/utils/cn';
import { ChevronLeft } from 'lucide-react';

interface TopNavBarProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  backLabel?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  className?: string;
  centerNode?: React.ReactNode;
}

export function TopNavBar({
  title,
  subtitle,
  onBack,
  backLabel,
  leading,
  trailing,
  className,
  centerNode,
}: TopNavBarProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full ios-glass border-b border-border transition-colors',
        className,
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-[70px]">
          {onBack ? (
            <button
              type="button"
              aria-label={backLabel || 'Regresar'}
              onClick={onBack}
              className="inline-flex items-center gap-1 text-primary hover:text-primary-hover font-medium text-sm active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
              {backLabel && <span className="hidden sm:inline">{backLabel}</span>}
            </button>
          ) : (
            leading
          )}
        </div>

        <div className="flex-1 text-center min-w-0 px-2 flex justify-center">
          {centerNode ? (
            centerNode
          ) : (
            <div className="truncate">
              {title && (
                <h1 className="text-sm font-semibold text-text-primary tracking-tight truncate">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-[11px] text-text-secondary truncate mt-0.5">{subtitle}</p>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 min-w-[70px]">{trailing}</div>
      </div>
    </header>
  );
}
