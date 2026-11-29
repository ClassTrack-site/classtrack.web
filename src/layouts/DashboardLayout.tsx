import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/shared/hooks/useAuth';
import { TopNavBar } from '@/shared/components/navigation/TopNavBar';
import { BottomTabBar, type TabItem } from '@/shared/components/navigation/BottomTabBar';
import { Badge } from '@/shared/components/ui';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import {
  Calendar,
  Clock,
  Users,
  LayoutDashboard,
  BookOpen,
  Building2,
  ChevronDown,
  GraduationCap,
  CheckCircle2,
  Bell,
} from 'lucide-react';
import {
  getDesktopNavItems,
  getMobileTabConfigs,
  type NavIconKey,
} from './navigationConfig';
import { ProfileSheet } from './components/ProfileSheet';
import { SchoolSwitcherSheet } from './components/SchoolSwitcherSheet';

const MOBILE_TAB_ICONS: Record<NavIconKey, React.ReactNode> = {
  dashboard: <LayoutDashboard className="h-5 w-5" />,
  users: <Users className="h-5 w-5" />,
  academic: <BookOpen className="h-5 w-5" />,
  schedules: <Clock className="h-5 w-5" />,
  sessions: <Calendar className="h-5 w-5" />,
  imports: <BookOpen className="h-5 w-5" />,
  reports: <BookOpen className="h-5 w-5" />,
  notifications: <Bell className="h-5 w-5" />,
  teacher_today: <Calendar className="h-5 w-5" />,
  my_group: <GraduationCap className="h-5 w-5" />,
  student_schedule: <Calendar className="h-5 w-5" />,
  student_attendance: <CheckCircle2 className="h-5 w-5" />,
  schools: <Building2 className="h-5 w-5" />,
};

export const DashboardLayout: React.FC = () => {
  const { user, activeProfile, availableProfiles, switchProfile, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isProfileSheetOpen, setIsProfileSheetOpen] = useState(false);
  const [isSchoolSwitcherOpen, setIsSchoolSwitcherOpen] = useState(false);

  const role = activeProfile?.role;
  const isGlobalAdmin = user?.isGlobalAdmin;
  const isGroupDirector = activeProfile?.isGroupDirector;

  const desktopNavItems = getDesktopNavItems(role, isGlobalAdmin, isGroupDirector);
  const mobileTabs: TabItem[] = getMobileTabConfigs(
    role,
    isGlobalAdmin,
    isGroupDirector,
  ).map((tab) => ({
    id: tab.id,
    label: tab.label,
    icon: MOBILE_TAB_ICONS[tab.iconKey],
  }));

  const activeTabId =
    mobileTabs.find((t) => location.pathname.startsWith(t.id))?.id || mobileTabs[0]?.id;

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans pb-20 sm:pb-8">
      {/* Top Navigation Bar con Glassmorphism */}
      <TopNavBar
        leading={
          <div className="flex items-center gap-2.5">
            <img
              src="/favicon.png"
              alt="ClassTrack"
              className="h-8 w-8 rounded-xl object-contain shadow-xs"
            />
            <img
              src="/logo.png"
              alt="ClassTrack"
              className="h-7 w-auto object-contain hidden sm:inline"
            />
          </div>
        }
        centerNode={
          activeProfile ? (
            <button
              type="button"
              onClick={() => {
                if (availableProfiles.length > 1 || isGlobalAdmin) {
                  setIsSchoolSwitcherOpen(true);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/70 hover:bg-white border border-black/[0.04] rounded-full shadow-xs active:scale-98 transition-all cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-800 truncate max-w-[150px] sm:max-w-[240px]">
                {activeProfile.schoolName}
              </span>
              {(availableProfiles.length > 1 || isGlobalAdmin) && (
                <ChevronDown className="h-3 w-3 text-slate-400" />
              )}
            </button>
          ) : isGlobalAdmin ? (
            <Badge variant="sky">Super Administrador SaaS</Badge>
          ) : null
        }
        trailing={
          <button
            type="button"
            onClick={() => setIsProfileSheetOpen(true)}
            className="h-8 w-8 rounded-full bg-sky-100 text-primary-text-on-soft font-bold text-xs flex items-center justify-center hover:bg-sky-200 transition-colors cursor-pointer border border-sky-200"
            aria-label="Perfil de usuario"
          >
            {user?.firstName?.charAt(0) || 'U'}
          </button>
        }
      />

      {/* Navegación Desktop (Píldoras tipo iOS debajo de TopBar) */}
      <nav
        aria-label="Navegación principal"
        className="hidden sm:block border-b border-black/[0.04] bg-white/40 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-1 overflow-x-auto">
          {desktopNavItems.map((item) => {
            const isActive = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  item.iconKey === 'notifications' ? 'flex items-center gap-1 ' : ''
                }${
                  isActive
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-slate-600 hover:bg-white/80'
                }`}
              >
                {item.iconKey === 'notifications' && <Bell className="h-3.5 w-3.5" />}
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Contenedor Principal de la Vista con animación de entrada fluida */}
      <main key={location.pathname} className="flex-1 max-w-7xl mx-auto w-full px-4 pt-4 animate-ios-slide">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>

      {/* Barra de Navegación Inferior (Móvil) */}
      <BottomTabBar
        tabs={mobileTabs}
        activeTab={activeTabId}
        onChange={(tabId) => navigate(tabId)}
      />

      {/* BottomSheet de Perfil y Cierre de Sesión */}
      <ProfileSheet
        isOpen={isProfileSheetOpen}
        onClose={() => setIsProfileSheetOpen(false)}
        user={user}
        activeProfile={activeProfile}
        onLogout={logout}
      />

      {/* BottomSheet Selector de Colegio (Solo si tiene múltiples perfiles o Super Admin) */}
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
