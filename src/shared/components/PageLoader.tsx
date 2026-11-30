import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface PageLoaderProps {
  message?: string;
  fullScreen?: boolean;
  className?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({
  message = 'Cargando ClassTrack...',
  fullScreen = false,
  className,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-3',
        fullScreen ? 'min-h-screen bg-background' : 'min-h-[300px]',
        className,
      )}
    >
      <div className="h-11 w-11 rounded-[14px] bg-surface border border-border flex items-center justify-center text-primary">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
      <p className="text-xs font-medium text-text-secondary tracking-tight">{message}</p>
    </div>
  );
};
