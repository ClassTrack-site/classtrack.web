import React from 'react';
import { Button, Card, Badge, type BadgeVariant } from '@/shared/components/ui';
import { School, Sparkles } from 'lucide-react';

interface PreviewStudent {
  name: string;
  status: BadgeVariant;
  label: string;
}

const PREVIEW_STUDENTS: PreviewStudent[] = [
  { name: 'Sofía Martínez Gómez', status: 'present', label: '[P] Presente' },
  { name: 'Valentina Restrepo Torres', status: 'absent', label: '[A] Ausente' },
  { name: 'Mateo Alejandro Rodríguez', status: 'late', label: '[T] Tarde' },
];

interface LandingHeroSectionProps {
  isAuthenticated: boolean;
  onPrimaryCta: () => void;
  onOpenDemoModal: () => void;
}

export const LandingHeroSection: React.FC<LandingHeroSectionProps> = ({
  isAuthenticated,
  onPrimaryCta,
  onOpenDemoModal,
}) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 px-4 text-center">
      <div className="max-w-4xl mx-auto space-y-6 animate-ios-slide">
        {/* Emblema Oficial ClassTrack */}
        <div className="flex justify-center">
          <img
            src="/favicon.png"
            alt="ClassTrack Icon"
            className="h-20 w-20 rounded-3xl object-contain shadow-xl shadow-sky-500/20 border border-sky-100/80 bg-white p-1"
          />
        </div>

        {/* Badge Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-100/80 border border-sky-200/60 rounded-full text-xs font-bold text-primary-text-on-soft shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span>ClassTrack v1.0 • Plataforma Escolar Multi-Tenant</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
          La gestión escolar ágil, <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
            horarios sin cruces
          </span>{' '}
          y control en tiempo real.
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          Diseñada con estilo táctil <strong>Mobile-First tipo iOS</strong> para que directores y docentes tomen asistencia en menos de 10 segundos, gestionen la regla de 72 horas y automaticen avisos a familias.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            variant="primary"
            size="lg"
            onClick={onPrimaryCta}
            className="w-full sm:w-auto px-8 font-extrabold shadow-lg shadow-sky-500/25"
            leftIcon={<School className="h-5 w-5" />}
          >
            {isAuthenticated ? 'Acceder a mi Panel' : 'Iniciar Sesión en ClassTrack'}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={onOpenDemoModal}
            className="w-full sm:w-auto font-bold bg-white text-slate-700"
          >
            Probar Cuentas Demo
          </Button>
        </div>

        {/* Interactive Mock Preview Card (iOS Look) */}
        <div className="pt-8 max-w-lg md:max-w-xl mx-auto">
          <Card className="p-4 sm:p-5 text-left border-black/[0.06] shadow-xl shadow-slate-900/5 relative overflow-hidden bg-white/95 backdrop-blur-md">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-800">Planilla en Vivo • San José (9-A)</span>
              </div>
              <Badge variant="warning" size="sm" dot>
                Ventana 72h activa
              </Badge>
            </div>

            <div className="pt-3 space-y-2">
              {PREVIEW_STUDENTS.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs"
                >
                  <span className="font-semibold text-slate-800">{item.name}</span>
                  <Badge variant={item.status} size="sm">
                    {item.label}
                  </Badge>
                </div>
              ))}
            </div>

            <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>⚡ Guardado atómico en base de datos</span>
              <span className="font-bold text-primary">Fórmula Oficial: 95.5%</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
