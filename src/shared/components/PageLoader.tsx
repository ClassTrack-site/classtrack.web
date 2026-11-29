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
      <div className="h-12 w-12 rounded-2xl bg-surface shadow-xs flex items-center justify-center text-primary">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
      <p className="text-xs font-semibold text-slate-500 tracking-tight">{message}</p>
    </div>
  );
};
