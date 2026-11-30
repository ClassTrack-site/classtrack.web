import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/shared/hooks/useAuth';
import { TopNavBar } from '@/shared/components/navigation/TopNavBar';
import { BottomTabBar, type TabItem } from '@/shared/components/navigation/BottomTabBar';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import {
  Calendar,
  Clock,
  Users,
  LayoutGrid,
  BookOpen,
  Building2,
  CheckCircle2,
  Bell,
  Upload,
  FileText,
  MoreHorizontal,
} from 'lucide-react';
import {
  getDesktopNavItems,
  getMobileTabConfigs,
  resolveBreadcrumbLabel,
  type NavIconKey,
} from './navigationConfig';
import { DesktopSidebar } from './components/DesktopSidebar';
import { DesktopTopHeader } from './components/DesktopTopHeader';
import { MobileNavigationDrawers } from './components/MobileNavigationDrawers';
import { ProfileSheet } from './components/ProfileSheet';
import { SchoolSwitcherSheet } from './components/SchoolSwitcherSheet';

const NAV_ICONS: Record<NavIconKey, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutGrid,
  users: Users,
  academic: BookOpen,
  schedules: Calendar,
  sessions: Clock,
  imports: Upload,
  reports: FileText,
  notifications: Bell,
  teacher_today: LayoutGrid,
  my_group: Users,
  student_schedule: Calendar,
  student_attendance: CheckCircle2,
  schools: Building2,
};

function getRoleSubtitle(
  role: string | undefined,
  isGlobalAdmin: boolean | undefined,
  isGroupDirector: boolean | undefined,
): string {
  if (isGlobalAdmin) return 'Superadministrador';
  if (role === 'school_admin') return 'Administrador del colegio';
  if (role === 'teacher') return isGroupDirector ? 'Docente · Dirección de grupo' : 'Docente';
  if (role === 'student') return 'Estudiante';
  return 'Usuario';
}

function getFooterWorkspaceLabel(
  role: string | undefined,
  isGlobalAdmin: boolean | undefined,
): string {
  if (isGlobalAdmin) return 'Administración global';
  if (role === 'teacher') return 'Espacio docente';
  if (role === 'student') return 'Tu espacio personal';
  return 'Gestión institucional';
}

export const DashboardLayout: React.FC = () => {
  const { user, activeProfile, availableProfiles, switchProfile, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isProfileSheetOpen, setIsProfileSheetOpen] = useState(false);
  const [isSchoolSwitcherOpen, setIsSchoolSwitcherOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const role = activeProfile?.role;
  const isGlobalAdmin = user?.isGlobalAdmin;
  const isGroupDirector = activeProfile?.isGroupDirector;
  const currentYear = new Date().getFullYear();

  const desktopNavItems = getDesktopNavItems(role, isGlobalAdmin, isGroupDirector);
  const mobileBaseTabs: TabItem[] = getMobileTabConfigs(
    role,
    isGlobalAdmin,
    isGroupDirector,
  ).map((tab) => {
    const Icon = NAV_ICONS[tab.iconKey];
    return { id: tab.id, label: tab.label, icon: <Icon className="h-5 w-5" /> };
  });

  const canSwitchSchool = availableProfiles.length > 1;
  const needsMoreTab = desktopNavItems.length > mobileBaseTabs.length || canSwitchSchool;
  const mobileTabs: TabItem[] = needsMoreTab
    ? [...mobileBaseTabs, { id: '__more__', label: 'Más', icon: <MoreHorizontal className="h-5 w-5" /> }]
    : mobileBaseTabs;

  const activeTabId =
    mobileBaseTabs.find((t) => location.pathname.startsWith(t.id))?.id ||
    (isMoreMenuOpen ? '__more__' : mobileBaseTabs[0]?.id);

  const breadcrumbParent = isGlobalAdmin
    ? 'Plataforma'
    : activeProfile?.schoolName || 'ClassTrack';
  const breadcrumbCurrent = resolveBreadcrumbLabel(location.pathname, desktopNavItems);

  const fullName = user ? `${user.firstName} ${user.lastName}`.trim() || user.email : 'Usuario';
  const profileDisplayName =
    isGlobalAdmin && fullName === user?.email ? 'Administración global' : fullName;
  const roleSubtitle = getRoleSubtitle(role, isGlobalAdmin, isGroupDirector);

  return (
    <div className="min-h-screen bg-background flex font-sans">
      <DesktopSidebar
        homePath={desktopNavItems[0]?.to || '/'}
        sectionLabel={isGlobalAdmin ? 'PLATAFORMA' : 'ESPACIO ACADÉMICO'}
        institutionName={
          isGlobalAdmin ? 'ClassTrack SaaS' : activeProfile?.schoolName || 'Institución'
        }
        institutionSubtitle={
          isGlobalAdmin ? 'Administración global' : `Año lectivo ${currentYear}`
        }
        canSwitchSchool={canSwitchSchool}
        onOpenSchoolSwitcher={() => setIsSchoolSwitcherOpen(true)}
        navItems={desktopNavItems}
        currentPath={location.pathname}
        navIcons={NAV_ICONS}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenProfile={() => setIsProfileSheetOpen(true)}
        profileDisplayName={profileDisplayName}
        profileRoleSubtitle={roleSubtitle}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <div className="md:hidden">
          <TopNavBar
            leading={
              <Link
                to={desktopNavItems[0]?.to || '/'}
                className="text-[18px] font-semibold tracking-tight text-text-primary"
              >
                ClassTrack
              </Link>
            }
            centerNode={
              <span className="text-[12px] font-medium text-text-secondary truncate max-w-[170px]">
                {breadcrumbParent}
              </span>
            }
            trailing={
              <div className="flex items-center gap-1.5">
                {role === 'school_admin' && (
                  <button
                    type="button"
                    aria-label="Notificaciones"
                    onClick={() => navigate('/notifications')}
                    className="h-8 w-8 rounded-[10px] hover:bg-surface-subtle text-text-body flex items-center justify-center cursor-pointer"
                  >
                    <Bell className="h-4.5 w-4.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsProfileSheetOpen(true)}
                  className="h-8 w-8 rounded-full bg-primary-soft text-primary-hover font-semibold text-xs flex items-center justify-center cursor-pointer"
                  aria-label="Perfil de usuario"
                >
                  {user?.firstName?.charAt(0) || 'U'}
                </button>
              </div>
            }
          />
        </div>

        <DesktopTopHeader
          breadcrumbParent={breadcrumbParent}
          breadcrumbCurrent={breadcrumbCurrent}
          currentYear={currentYear}
          notificationAriaLabel={role === 'school_admin' ? 'Ir a notificaciones' : 'Opciones de cuenta'}
          onBellClick={() => {
            if (role === 'school_admin') navigate('/notifications');
            else setIsProfileSheetOpen(true);
          }}
        />

        <main
          key={location.pathname}
          className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-24 md:py-9 animate-ios-slide"
        >
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>

        <footer className="hidden md:flex items-center justify-between px-6 lg:px-10 py-5 max-w-[1200px] w-full mx-auto text-[10px] text-text-secondary">
          <span>ClassTrack / {getFooterWorkspaceLabel(role, isGlobalAdmin)}</span>
          <span>
            {activeProfile?.schoolSlug ? `${activeProfile.schoolSlug} · ` : ''}Año lectivo{' '}
            {currentYear}
          </span>
        </footer>
      </div>

      <BottomTabBar
        tabs={mobileTabs}
        activeTab={activeTabId || ''}
        onChange={(tabId) => {
          if (tabId === '__more__') setIsMoreMenuOpen(true);
          else navigate(tabId);
        }}
      />

      <MobileNavigationDrawers
        isMoreOpen={isMoreMenuOpen}
        onCloseMore={() => setIsMoreMenuOpen(false)}
        isHelpOpen={isHelpOpen}
        onCloseHelp={() => setIsHelpOpen(false)}
        breadcrumbParent={breadcrumbParent}
        navItems={desktopNavItems}
        navIcons={NAV_ICONS}
        onNavigate={(path) => navigate(path)}
        canSwitchSchool={canSwitchSchool}
        activeSchoolName={activeProfile?.schoolName}
        roleSubtitle={roleSubtitle}
        onOpenSchoolSwitcher={() => setIsSchoolSwitcherOpen(true)}
        onOpenProfile={() => setIsProfileSheetOpen(true)}
      />

      <ProfileSheet
        isOpen={isProfileSheetOpen}
        onClose={() => setIsProfileSheetOpen(false)}
        user={user}
        activeProfile={activeProfile}
        onLogout={logout}
      />

      <SchoolSwitcherSheet
        isOpen={isSchoolSwitcherOpen}
        onClose={() => setIsSchoolSwitcherOpen(false)}
        availableProfiles={availableProfiles}
        activeProfile={activeProfile}
        onSwitchProfile={switchProfile}
      />
    </div>
  );
};
