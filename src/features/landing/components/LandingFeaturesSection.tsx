import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, FileText } from 'lucide-react';

const BENEFITS = [
  {
    icon: CheckCircle2,
    title: 'Asistencia sin fricción.',
    description: 'Registra presentes, tardes, ausencias y excusas desde una sola planilla.',
  },
  {
    icon: Clock,
    title: 'Una agenda en orden.',
    description: 'Organiza horarios, sesiones y suplencias sin perder el contexto.',
  },
  {
    icon: FileText,
    title: 'Información para acompañar.',
    description: 'Consulta y exporta reportes de asistencia por grupo o estudiante.',
  },
];

const ATTENDANCE_ROWS = [
  {
    name: 'Sofía Martínez Gómez',
    doc: 'TI 1023456701',
    selected: 'P',
    note: 'Añadir observación',
    mutedNote: true,
  },
  {
    name: 'Valentina Restrepo Torres',
    doc: 'TI 1023456702',
    selected: 'T',
    note: 'Llegada a las 07:12',
    mutedNote: false,
  },
  {
    name: 'Mateo Alejandro Rodríguez',
    doc: 'TI 1023456703',
    selected: 'P',
    note: 'Añadir observación',
    mutedNote: true,
  },
  {
    name: 'Isabella García López',
    doc: 'TI 1023456704',
    selected: 'A',
    note: 'Sin aviso del acudiente',
    mutedNote: false,
  },
  {
    name: 'Luciana Castro Ruiz',
    doc: 'TI 1023456706',
    selected: 'E',
    note: 'Incapacidad médica informada',
    mutedNote: false,
  },
];

const CODE_STYLES: Record<string, string> = {
  P: 'bg-success-soft border-success text-success font-semibold',
  T: 'bg-warning-soft border-warning text-warning font-semibold',
  A: 'bg-danger-soft border-danger text-danger font-semibold',
  E: 'bg-purple-soft border-purple text-purple font-semibold',
};

export const LandingFeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-16 px-4 sm:px-6 lg:px-10 space-y-14">
      <div className="max-w-[1120px] mx-auto">
        <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-tight text-text-primary text-center">
          Menos pasos. Más posibilidades.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-surface-subtle rounded-[22px] p-7 flex flex-col justify-between min-h-[206px]"
              >
                <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
                <div className="mt-6">
                  <h3 className="text-[20px] font-semibold text-text-primary tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-text-secondary leading-relaxed mt-3">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Destacado de la planilla de asistencia (Figma 01 · Asistencia) */}
      <div className="max-w-[1120px] mx-auto bg-hero-soft rounded-[28px] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-primary-hover">
            EL DETALLE HACE LA DIFERENCIA
          </p>
          <h3 className="text-[30px] sm:text-[39px] font-semibold tracking-tight text-accent-ink leading-[1.15]">
            Cada estudiante.
            <br />
            Cada clase.
          </h3>
          <p className="text-[15px] text-accent-ink-muted leading-relaxed">
            Estados claros, observaciones y un historial de cambios para acompañar cada registro.
          </p>
          <div className="pt-2">
            <Link
              to="/login"
              className="inline-flex items-center text-[13px] font-medium text-primary-hover hover:underline"
            >
              Conoce la planilla →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-surface rounded-[14px] p-4 sm:p-5 shadow-card-preview border border-border/70">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-[14px] font-semibold text-text-primary">
                    Registro de asistencia
                  </span>
                  <span className="text-[11px] text-text-secondary">Auditoría</span>
                </div>
                <p className="text-[10px] text-text-secondary mt-0.5">
                  P Presente · T Tarde · A Ausente · E Excusa
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="px-2.5 py-1 rounded-[7px] bg-surface-subtle text-[10px] font-medium text-primary">
                  Todos presentes
                </span>
                <span className="px-2 py-0.5 rounded-[5px] bg-success-soft text-[10px] font-medium text-success">
                  Registro disponible
                </span>
              </div>
            </div>

            <div className="bg-surface-subtle rounded-[6px] px-3 py-1.5 grid grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary mb-1">
              <span className="col-span-5">ESTUDIANTE</span>
              <span className="col-span-4">ESTADO</span>
              <span className="col-span-3">OBSERVACIONES</span>
            </div>

            <div className="divide-y divide-border-subtle">
              {ATTENDANCE_ROWS.map((row) => (
                <div key={row.doc} className="py-2 px-1.5 grid grid-cols-12 items-center gap-2">
                  <div className="col-span-5 min-w-0">
                    <p className="text-[11px] font-medium text-text-primary truncate">{row.name}</p>
                    <p className="text-[9px] text-text-secondary">{row.doc}</p>
                  </div>
                  <div className="col-span-4 flex items-center gap-1">
                    {(['P', 'T', 'A', 'E'] as const).map((code) => {
                      const active = row.selected === code;
                      return (
                        <span
                          key={code}
                          className={`inline-flex items-center justify-center h-6 w-7 rounded-[5px] text-[10px] border ${
                            active
                              ? CODE_STYLES[code]
                              : 'bg-surface-subtle border-transparent text-text-secondary font-medium'
                          }`}
                        >
                          {code}
                        </span>
                      );
                    })}
                  </div>
                  <span
                    className={`col-span-3 text-[10px] truncate ${
                      row.mutedNote ? 'text-text-secondary/80' : 'text-text-body'
                    }`}
                  >
                    {row.note}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2.5 mt-1 border-t border-border-subtle flex items-center justify-between text-[10px]">
              <span className="text-text-secondary">Mostrando 1–6 de 32 estudiantes</span>
              <span className="text-primary font-medium">‹ 1 de 6 ›</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
