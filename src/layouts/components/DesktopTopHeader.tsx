import React from 'react';
import { Bell, ChevronRight } from 'lucide-react';

interface DesktopTopHeaderProps {
  breadcrumbParent: string;
  breadcrumbCurrent: string;
  currentYear: number;
  notificationAriaLabel: string;
  onBellClick: () => void;
}

export const DesktopTopHeader: React.FC<DesktopTopHeaderProps> = ({
  breadcrumbParent,
  breadcrumbCurrent,
  currentYear,
  notificationAriaLabel,
  onBellClick,
}) => {
  return (
    <header className="hidden md:flex h-[72px] bg-surface border-b border-border px-6 lg:px-10 items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-2.5 text-[13px] min-w-0">
        <span className="text-text-secondary truncate">{breadcrumbParent}</span>
        <ChevronRight className="h-3.5 w-3.5 text-text-muted shrink-0" aria-hidden="true" />
        <span className="font-medium text-text-primary truncate">{breadcrumbCurrent}</span>
      </div>

      <div className="flex items-center gap-5 text-[13px] text-text-secondary shrink-0">
        <span>{currentYear}</span>
        <button
          type="button"
          onClick={onBellClick}
          className="h-9 w-9 rounded-[10px] hover:bg-surface-subtle text-text-body flex items-center justify-center transition-colors cursor-pointer"
          aria-label={notificationAriaLabel}
        >
          <Bell className="h-[18px] w-[18px]" />
        </button>
      </div>
    </header>
  );
};
