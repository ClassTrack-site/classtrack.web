import React from 'react';
import { Building2, BookOpen, Calendar, Lock, Check } from 'lucide-react';

const ROLES = [
  {
    icon: Building2,
    title: 'Administración',
    subtitle: 'Una visión de tu colegio.',
    description: 'Usuarios, grupos, periodos y operación académica en orden.',
  },
  {
    icon: BookOpen,
    title: 'Docentes',
    subtitle: 'Más tiempo para enseñar.',
    description: 'Tu jornada, tu grupo y la asistencia de cada clase, siempre a mano.',
  },
  {
    icon: Calendar,
    title: 'Estudiantes',
    subtitle: 'Tu día, con claridad.',
    description: 'Consulta tu horario y lleva el seguimiento de tu asistencia.',
  },
];

const SECURITY_PILLARS = [
  'Permisos por rol',
  'Historial de cambios',
  'Información institucional',
];

export const LandingRolesSection: React.FC = () => {
  return (
    <section id="roles" className="py-12 px-4 sm:px-6 lg:px-10 space-y-14">
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center">
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-tight text-text-primary">
            Un lugar para cada persona.
          </h2>
          <p className="text-[15px] sm:text-[16px] text-text-secondary mt-3">
            La información adecuada, para quien la necesita.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-11">
          {ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.title}
                className="bg-surface-subtle rounded-[22px] p-7 min-h-[236px] flex flex-col justify-between"
              >
                <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
                <div className="mt-6 space-y-2">
                  <h3 className="text-[21px] font-semibold text-text-primary tracking-tight">
                    {role.title}
                  </h3>
                  <p className="text-[14px] font-medium text-text-body">{role.subtitle}</p>
                  <p className="text-[13px] text-text-secondary leading-relaxed pt-1">
                    {role.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Seguridad y trazabilidad */}
      <div
        id="security"
        className="max-w-[1120px] mx-auto bg-surface-subtle rounded-[28px] p-7 sm:p-9 lg:px-10"
      >
        <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-7">
          <div className="h-11 w-11 rounded-[12px] bg-primary-soft text-primary flex items-center justify-center shrink-0 mt-1">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <h3 className="text-[24px] sm:text-[27px] font-semibold tracking-tight text-text-primary">
                Cada colegio, su propio espacio.
              </h3>
              <p className="text-[15px] text-text-secondary mt-2">
                Acceso por perfiles y trazabilidad para una gestión más responsable.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-3 pt-2">
              {SECURITY_PILLARS.map((item) => (
                <div key={item} className="inline-flex items-center gap-2 text-[13px] font-medium text-text-body">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
