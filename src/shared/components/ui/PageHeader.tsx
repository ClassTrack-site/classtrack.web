import React from 'react';
import { cn } from '@/shared/utils/cn';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  action,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4',
        className,
      )}
    >
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-primary leading-tight">
          {eyebrow}
        </p>
        <h1 className="text-[26px] sm:text-[32px] font-semibold tracking-tight text-text-primary leading-[1.2] mt-1.5">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[13px] sm:text-[14px] text-text-secondary mt-1.5 leading-snug">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 flex items-center gap-2.5">{action}</div>}
    </div>
  );
};
