import React from 'react';
import { cn } from '@/shared/utils/cn';

export interface TabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  badge?: number | string;
}

interface BottomTabBarProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

export function BottomTabBar({
  tabs,
  activeTab,
  onChange,
  className,
}: BottomTabBarProps) {
  return (
    <nav
      aria-label="Navegación principal móvil"
      className={cn(
        'fixed bottom-0 left-0 right-0 z-40 ios-glass border-t border-border pb-safe md:hidden',
        className,
      )}
    >
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onChange(tab.id)}
              className="relative flex flex-col items-center justify-center flex-1 h-full py-1 text-center transition-transform active:scale-95 cursor-pointer"
            >
              <div className="relative">
                <span
                  className={cn(
                    'transition-colors duration-150',
                    isActive ? 'text-primary' : 'text-text-muted',
                  )}
                >
                  {isActive && tab.activeIcon ? tab.activeIcon : tab.icon}
                </span>

                {tab.badge !== undefined && (
                  <span className="absolute -top-1 -right-2 px-1.5 py-0.5 bg-danger text-white text-[9px] font-semibold rounded-full min-w-4 text-center">
                    {tab.badge}
                  </span>
                )}
              </div>

              <span
                className={cn(
                  'text-[10px] tracking-tight mt-1 transition-colors',
                  isActive ? 'text-primary font-semibold' : 'text-text-secondary font-medium',
                )}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
