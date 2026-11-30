import React from 'react';
import {
  Building2,
  LayoutGrid,
  Users,
  BookOpen,
  Calendar,
  Clock,
  Upload,
  FileText,
  Bell,
  HelpCircle,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { Badge } from '@/shared/components/ui';

const PREVIEW_NAV = [
  { label: 'Resumen', icon: LayoutGrid, active: true },
  { label: 'Usuarios', icon: Users },
  { label: 'Académico', icon: BookOpen },
  { label: 'Horarios', icon: Calendar },
  { label: 'Sesiones', icon: Clock },
  { label: 'Importaciones', icon: Upload },
  { label: 'Reportes', icon: FileText },
  { label: 'Notificaciones', icon: Bell },
];

const PREVIEW_SESSIONS = [
  { time: '07:00–08:30', subject: 'Matemáticas', meta: '9-A · Salón 201', teacher: 'Laura Gómez', done: true },
  { time: '07:00–08:30', subject: 'Lengua castellana', meta: '8-B · Salón 104', teacher: 'Andrés Pérez', done: true },
  { time: '08:45–10:15', subject: 'Ciencias naturales', meta: '9-A · Laboratorio 1', teacher: 'Daniela Torres', done: false },
  { time: '10:30–12:00', subject: 'Inglés', meta: '10-A · Salón 302', teacher: 'Camila Rojas', done: false },
];

const PREVIEW_EVENTS = [
  { day: '25', month: 'NOV', title: 'Jornada pedagógica', meta: 'Miércoles · No lectivo' },
  { day: '27', month: 'NOV', title: 'Cierre del periodo IV', meta: 'Viernes · Año 2026' },
  { day: '30', month: 'NOV', title: 'Inicio de vacaciones', meta: 'Lunes · No lectivo' },
];

export const LandingProductPreview: React.FC = () => {
  return (
    <div className="max-w-[1120px] mx-auto mt-12 sm:mt-14 bg-showcase-bg rounded-[28px] p-4 sm:p-7 lg:p-9">
      <div className="bg-background border border-border-subtle rounded-[18px] shadow-showcase overflow-hidden grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[216px_1fr] text-left">
        <aside className="hidden md:flex flex-col bg-sidebar p-3.5 border-r border-border">
          <p className="text-[18px] font-semibold tracking-tight text-text-primary px-2 pt-1">
            ClassTrack
          </p>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-text-secondary px-2 mt-5 mb-2">
            ESPACIO ACADÉMICO
          </p>
          <div className="bg-surface rounded-[11px] p-2.5 flex items-center justify-between gap-2 mb-4 border border-border/60">
            <div className="flex items-center gap-2 min-w-0">
              <Building2 className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-text-primary truncate">
                  San José Campestre
                </p>
                <p className="text-[9px] text-text-secondary">Año lectivo 2026</p>
              </div>
            </div>
            <ChevronDown className="h-3 w-3 text-text-secondary shrink-0" aria-hidden="true" />
          </div>

          <div className="space-y-1 flex-1">
            {PREVIEW_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`relative flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-[12px] ${
                    item.active
                      ? 'bg-nav-active text-primary font-semibold'
                      : 'text-text-body font-medium'
                  }`}
                >
                  {item.active && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded bg-primary" />
                  )}
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>

          <div className="pt-3 mt-4 border-t border-border-control space-y-2 px-2">
            <div className="flex items-center gap-2 text-[11px] text-text-secondary">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ayuda y soporte</span>
            </div>
            <div className="pt-1">
              <p className="text-[11px] font-medium text-text-primary">Carolina Herrera</p>
              <p className="text-[10px] text-text-secondary">Administradora del colegio</p>
            </div>
          </div>
        </aside>

        <div className="flex flex-col min-w-0">
          <div className="bg-surface h-[48px] px-5 border-b border-border flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2 text-text-secondary">
              <span>San José Campestre</span>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <span className="font-medium text-text-primary">Resumen</span>
            </div>
            <div className="flex items-center gap-3 text-text-secondary">
              <span className="inline-flex items-center gap-1">
                2026 <ChevronDown className="h-3 w-3" aria-hidden="true" />
              </span>
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-wider text-primary">
                  RESUMEN
                </p>
                <p className="text-[20px] sm:text-[24px] font-semibold text-text-primary tracking-tight">
                  Todo listo para un gran día.
                </p>
                <p className="text-[11px] text-text-secondary">
                  Lunes, 23 de noviembre de 2026
                </p>
              </div>
              <span className="px-3.5 py-2 rounded-[10px] bg-primary text-on-primary text-[11px] font-medium">
                Ver sesiones
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-surface rounded-[14px] p-3.5 border border-border/70">
                <p className="text-[11px] font-medium text-text-secondary">Estudiantes activos</p>
                <p className="text-[24px] font-semibold text-text-primary my-1">864</p>
                <p className="text-[10px] text-text-secondary">Matriculados en el año 2026</p>
              </div>
              <div className="bg-surface rounded-[14px] p-3.5 border border-border/70">
                <p className="text-[11px] font-medium text-text-secondary">Equipo docente</p>
                <p className="text-[24px] font-semibold text-text-primary my-1">48</p>
                <p className="text-[10px] text-text-secondary">Docentes de la institución</p>
              </div>
              <div className="bg-surface rounded-[14px] p-3.5 border border-border/70">
                <p className="text-[11px] font-medium text-text-secondary">Grupos académicos</p>
                <p className="text-[24px] font-semibold text-text-primary my-1">28</p>
                <p className="text-[10px] text-text-secondary">Distribuidos en 32 aulas</p>
              </div>
              <div className="bg-primary rounded-[14px] p-3.5 text-on-primary">
                <p className="text-[11px] font-medium text-on-primary-soft">Asistencia semanal</p>
                <p className="text-[24px] font-semibold my-1">96,8 %</p>
                <p className="text-[10px] text-on-primary-soft">Semana del 16 al 20 nov</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8 bg-surface rounded-[14px] p-4 border border-border/70">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-[14px] font-semibold text-text-primary">
                      La operación de hoy
                    </p>
                    <p className="text-[10px] text-text-secondary">
                      Sesiones del lunes, 23 de noviembre
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-primary">Ver agenda →</span>
                </div>

                <div className="bg-surface-subtle rounded-[7px] px-3 py-1.5 grid grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary mb-1">
                  <span className="col-span-3">HORA</span>
                  <span className="col-span-4">CLASE</span>
                  <span className="col-span-3">DOCENTE</span>
                  <span className="col-span-2">ESTADO</span>
                </div>

                <div className="divide-y divide-border">
                  {PREVIEW_SESSIONS.map((s) => (
                    <div
                      key={`${s.time}-${s.subject}`}
                      className="py-2.5 px-2 grid grid-cols-12 items-center gap-2 text-[11px]"
                    >
                      <span className="col-span-3 font-medium text-text-body tabular-nums">
                        {s.time}
                      </span>
                      <div className="col-span-4 min-w-0">
                        <p className="font-medium text-text-primary truncate">{s.subject}</p>
                        <p className="text-[10px] text-text-secondary truncate">{s.meta}</p>
                      </div>
                      <span className="col-span-3 text-text-body truncate">{s.teacher}</span>
                      <div className="col-span-2">
                        <Badge variant={s.done ? 'present' : 'sky'} size="sm">
                          {s.done ? 'Completada' : 'Programada'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 bg-surface rounded-[14px] p-4 border border-border/70 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-[14px] font-semibold text-text-primary">
                    El colegio, en sintonía.
                  </p>
                  <p className="text-[10px] text-text-secondary mb-3">
                    Calendario institucional
                  </p>
                  <div className="divide-y divide-border">
                    {PREVIEW_EVENTS.map((ev) => (
                      <div key={ev.title} className="py-2.5 flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-[9px] bg-surface-subtle flex flex-col items-center justify-center shrink-0">
                          <span className="text-[13px] font-semibold text-primary leading-none">
                            {ev.day}
                          </span>
                          <span className="text-[8px] font-semibold text-text-secondary mt-0.5">
                            {ev.month}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-text-primary truncate">
                            {ev.title}
                          </p>
                          <p className="text-[10px] text-text-secondary truncate">{ev.meta}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-primary-tint rounded-[10px] p-3">
                  <p className="text-[11px] font-semibold text-primary-hover">
                    Cada registro hace la diferencia.
                  </p>
                  <p className="text-[10px] text-accent-ink-muted mt-0.5">
                    Revisa la asistencia desde cada sesión.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
