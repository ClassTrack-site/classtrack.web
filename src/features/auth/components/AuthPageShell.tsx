import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';

interface AuthPageShellProps {
  children: React.ReactNode;
  maxWidthClass?: string;
}

export const AuthPageShell: React.FC<AuthPageShellProps> = ({
  children,
  maxWidthClass = 'max-w-[1280px]',
}) => {
  return (
    <div className="min-h-screen bg-surface-subtle flex flex-col font-sans">
      <header className="w-full px-6 sm:px-10 lg:px-20 pt-7 pb-4">
        <div className={cn('mx-auto flex items-center justify-between', maxWidthClass)}>
          <Link
            to="/"
            className="text-[23px] sm:text-[25px] font-semibold tracking-tight text-text-primary hover:opacity-85 transition-opacity"
          >
            ClassTrack
          </Link>
          <Link
            to="/"
            className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            ← Volver al inicio
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8">
        <div className={cn('w-full mx-auto', maxWidthClass)}>{children}</div>
      </main>

      <footer className="w-full px-6 sm:px-10 lg:px-20 py-6">
        <div
          className={cn(
            'mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-text-secondary',
            maxWidthClass,
          )}
        >
          <span>ClassTrack · Gestión académica, con claridad.</span>
          <span>Tu acceso es personal e institucional.</span>
        </div>
      </footer>
    </div>
  );
};
