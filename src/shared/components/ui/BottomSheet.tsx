import React, { useEffect, useId } from 'react';
import { cn } from '@/shared/utils/cn';
import { X } from 'lucide-react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  maxHeight?: string;
  variant?: 'dialog' | 'drawer';
}

export function BottomSheet({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxHeight = 'max-h-[88vh]',
  variant = 'dialog',
}: BottomSheetProps) {
  const titleId = useId();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isDrawer = variant === 'drawer';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      className={cn(
        'fixed inset-0 z-50 flex animate-ios-fade',
        isDrawer ? 'items-end sm:items-stretch sm:justify-end' : 'items-end sm:items-center justify-center p-0 sm:p-4',
      )}
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-overlay backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
      />

      <div
        className={cn(
          'relative w-full bg-surface shadow-2xl flex flex-col overflow-hidden z-10',
          isDrawer
            ? 'max-h-[92vh] sm:max-h-none sm:h-full sm:max-w-[540px] rounded-t-[24px] sm:rounded-none animate-ios-sheet sm:animate-ios-drawer'
            : cn(
                'max-w-lg rounded-t-[24px] sm:rounded-[24px] animate-ios-sheet sm:animate-ios-dialog',
                maxHeight,
              ),
        )}
      >
        {!isDrawer && (
          <div className="pt-3 pb-1 flex justify-center sm:hidden shrink-0">
            <div className="w-10 h-1 bg-border-strong rounded-full" />
          </div>
        )}

        <div
          className={cn(
            'flex items-start justify-between gap-4 border-b border-border shrink-0',
            isDrawer ? 'px-6 sm:px-8 pt-6 pb-5' : 'px-6 py-4',
          )}
        >
          <div className="min-w-0 pr-2">
            {title && (
              <h3
                id={titleId}
                className={cn(
                  'font-semibold text-text-primary truncate tracking-tight',
                  isDrawer ? 'text-[22px] sm:text-[26px] leading-tight' : 'text-lg',
                )}
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-[13px] text-text-secondary truncate mt-1">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-surface-subtle text-text-secondary hover:bg-surface-muted hover:text-text-primary flex items-center justify-center transition-colors cursor-pointer shrink-0 active:scale-95"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className={cn('overflow-y-auto pb-safe flex-1', isDrawer ? 'p-6 sm:p-8' : 'p-6')}>
          {children}
        </div>
      </div>
    </div>
  );
}
