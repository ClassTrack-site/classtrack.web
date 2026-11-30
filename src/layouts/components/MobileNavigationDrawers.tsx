import React from 'react';
import { Building2, ChevronRight, UserCircle2 } from 'lucide-react';
import { BottomSheet, InsetGroup, InsetItem } from '@/shared/components/ui';
import type { DesktopNavItem, NavIconKey } from '../navigationConfig';

interface MobileNavigationDrawersProps {
  isMoreOpen: boolean;
  onCloseMore: () => void;
  isHelpOpen: boolean;
  onCloseHelp: () => void;
  breadcrumbParent: string;
  navItems: DesktopNavItem[];
  navIcons: Record<NavIconKey, React.ComponentType<{ className?: string }>>;
  onNavigate: (path: string) => void;
  canSwitchSchool: boolean;
  activeSchoolName?: string;
  roleSubtitle: string;
  onOpenSchoolSwitcher: () => void;
  onOpenProfile: () => void;
}

export const MobileNavigationDrawers: React.FC<MobileNavigationDrawersProps> = ({
  isMoreOpen,
  onCloseMore,
  isHelpOpen,
  onCloseHelp,
  breadcrumbParent,
  navItems,
  navIcons,
  onNavigate,
  canSwitchSchool,
  activeSchoolName,
  roleSubtitle,
  onOpenSchoolSwitcher,
  onOpenProfile,
}) => {
  return (
    <>
      <BottomSheet
        isOpen={isMoreOpen}
        onClose={onCloseMore}
        title="Menú de navegación"
        subtitle={breadcrumbParent}
      >
        <div className="space-y-4">
          <InsetGroup>
            {navItems.map((item) => {
              const Icon = navIcons[item.iconKey];
              return (
                <InsetItem
                  key={item.to}
                  clickable
                  onClick={() => {
                    onCloseMore();
                    onNavigate(item.to);
                  }}
                  icon={<Icon className="h-4 w-4" aria-hidden="true" />}
                  title={item.label}
                  trailing={<ChevronRight className="h-4 w-4 text-text-muted" aria-hidden="true" />}
                />
              );
            })}
          </InsetGroup>

          <InsetGroup title="Cuenta">
            {canSwitchSchool && (
              <InsetItem
                clickable
                onClick={() => {
                  onCloseMore();
                  onOpenSchoolSwitcher();
                }}
                icon={<Building2 className="h-4 w-4" aria-hidden="true" />}
                title="Cambiar de colegio"
                subtitle={activeSchoolName}
                trailing={<ChevronRight className="h-4 w-4 text-text-muted" aria-hidden="true" />}
              />
            )}
            <InsetItem
              clickable
              onClick={() => {
                onCloseMore();
                onOpenProfile();
              }}
              icon={<UserCircle2 className="h-4 w-4" aria-hidden="true" />}
              title="Mi perfil y contraseña"
              subtitle={roleSubtitle}
              trailing={<ChevronRight className="h-4 w-4 text-text-muted" aria-hidden="true" />}
            />
          </InsetGroup>
        </div>
      </BottomSheet>

      <BottomSheet
        isOpen={isHelpOpen}
        onClose={onCloseHelp}
        title="Ayuda y soporte"
        subtitle="Guía rápida de operación en ClassTrack"
      >
        <div className="space-y-4 text-[13px] text-text-body leading-relaxed">
          <div className="p-4 rounded-[14px] bg-surface-subtle space-y-1.5">
            <p className="font-semibold text-text-primary">Ventana de registro de 72 horas</p>
            <p className="text-text-secondary text-xs">
              Los docentes pueden registrar o ajustar asistencia durante las 72 horas posteriores al
              inicio de cada sesión en periodos abiertos.
            </p>
          </div>
          <div className="p-4 rounded-[14px] bg-surface-subtle space-y-1.5">
            <p className="font-semibold text-text-primary">Cargas masivas atómicas</p>
            <p className="text-text-secondary text-xs">
              Si un archivo Excel contiene errores de validación, no se aplican cambios parciales
              hasta corregir todas las filas indicadas.
            </p>
          </div>
          <p className="text-xs text-text-secondary">
            Para ajustes administrativos fuera de plazo o cambio de datos del acudiente, comunícate
            con el administrador de tu institución.
          </p>
        </div>
      </BottomSheet>
    </>
  );
};
