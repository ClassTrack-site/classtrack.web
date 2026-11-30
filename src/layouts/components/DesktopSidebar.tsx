import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ChevronDown, HelpCircle, UserCircle2 } from 'lucide-react';
import type { DesktopNavItem, NavIconKey } from '../navigationConfig';

interface DesktopSidebarProps {
  homePath: string;
  sectionLabel: string;
  institutionName: string;
  institutionSubtitle: string;
  canSwitchSchool: boolean;
  onOpenSchoolSwitcher: () => void;
  navItems: DesktopNavItem[];
  currentPath: string;
  navIcons: Record<NavIconKey, React.ComponentType<{ className?: string }>>;
  onOpenHelp: () => void;
  onOpenProfile: () => void;
  profileDisplayName: string;
  profileRoleSubtitle: string;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  homePath,
  sectionLabel,
  institutionName,
  institutionSubtitle,
  canSwitchSchool,
  onOpenSchoolSwitcher,
  navItems,
  currentPath,
  navIcons,
  onOpenHelp,
  onOpenProfile,
  profileDisplayName,
  profileRoleSubtitle,
}) => {
  return (
    <aside className="hidden md:flex md:w-[248px] md:shrink-0 md:flex-col bg-sidebar border-r border-border sticky top-0 h-screen">
      <div className="p-4 pt-7 flex flex-col h-full">
        <Link
          to={homePath}
          className="px-3 text-[24px] font-semibold tracking-tight text-text-primary hover:opacity-85 transition-opacity"
        >
          ClassTrack
        </Link>

        <p className="px-3 mt-7 mb-2.5 text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
          {sectionLabel}
        </p>

        <button
          type="button"
          disabled={!canSwitchSchool}
          onClick={() => {
            if (canSwitchSchool) onOpenSchoolSwitcher();
          }}
          className={`w-full bg-surface rounded-[14px] px-3 py-2.5 flex items-center justify-between gap-2 text-left border border-border/60 ${
            canSwitchSchool ? 'hover:border-primary/40 cursor-pointer' : 'cursor-default'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Building2 className="h-4.5 w-4.5 text-primary shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-text-primary truncate">
                {institutionName}
              </p>
              <p className="text-[10px] text-text-secondary truncate mt-0.5">
                {institutionSubtitle}
              </p>
            </div>
          </div>
          {canSwitchSchool && (
            <ChevronDown className="h-3.5 w-3.5 text-text-secondary shrink-0" aria-hidden="true" />
          )}
        </button>

        <nav
          aria-label="Navegación principal"
          className="mt-6 space-y-1 flex-1 overflow-y-auto pr-0.5"
        >
          {navItems.map((item) => {
            const Icon = navIcons[item.iconKey];
            const isActive = item.exact
              ? currentPath === item.to
              : currentPath.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative flex items-center gap-3 h-[42px] px-3 rounded-[10px] text-[13px] transition-colors ${
                  isActive
                    ? 'bg-nav-active text-primary font-semibold'
                    : 'text-text-body hover:bg-surface/65 font-medium'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-3 bottom-3 w-[3px] rounded-[2px] bg-primary"
                  />
                )}
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-3 mt-4 space-y-3 shrink-0">
          <button
            type="button"
            onClick={onOpenHelp}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-[10px] text-[13px] text-text-secondary hover:text-text-primary hover:bg-surface/60 transition-colors cursor-pointer"
          >
            <HelpCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            <span>Ayuda y soporte</span>
          </button>

          <div className="h-px bg-border-control" />

          <button
            type="button"
            onClick={onOpenProfile}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[12px] hover:bg-surface/75 transition-colors text-left cursor-pointer group"
            aria-label="Abrir perfil y opciones de cuenta"
          >
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-text-primary truncate group-hover:text-primary transition-colors">
                {profileDisplayName}
              </p>
              <p className="text-[11px] text-text-secondary truncate mt-0.5">
                {profileRoleSubtitle}
              </p>
            </div>
            <UserCircle2
              className="h-4 w-4 text-text-secondary group-hover:text-primary shrink-0"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </aside>
  );
};
