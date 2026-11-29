import React from 'react';
import { Card, Badge } from '@/shared/components/ui';
import {
  Clock,
  ShieldCheck,
  FileSpreadsheet,
  Smartphone,
  Bell,
  Calendar,
} from 'lucide-react';

export const LandingFeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-16 bg-white px-4 border-t border-black/[0.04]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <Badge variant="sky">Arquitectura y Negocio</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Diseñada para la realidad del colegio
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Elimina los retrasos burocráticos y centraliza la vida académica en una sola herramienta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 space-y-3 bg-surface-subtle border-slate-100">
            <div className="h-10 w-10 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
              <Smartphone className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Mobile-First Táctil (iOS)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Sin tablas con scroll horizontal. Los docentes marcan asistencia con botones rápidos [P], [T], [A], [E] desde su celular en segundos.
            </p>
          </Card>

          <Card className="p-6 space-y-3 bg-surface-subtle border-slate-100">
            <div className="h-10 w-10 rounded-2xl bg-amber-100 text-warning flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Regla Estricta de las 72 Horas</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Bloqueo automático de edición extemporánea. Toda modificación posterior exige justificación obligatoria y auditoría inmutable.
            </p>
          </Card>

          <Card className="p-6 space-y-3 bg-surface-subtle border-slate-100">
            <div className="h-10 w-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <Calendar className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Horarios sin Cruces de Recursos</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              El motor previene solapamiento de docentes, aulas ocupadas o grupos con clases simultáneas en tiempo real.
            </p>
          </Card>

          <Card className="p-6 space-y-3 bg-surface-subtle border-slate-100">
            <div className="h-10 w-10 rounded-2xl bg-rose-100 text-danger flex items-center justify-center">
              <Bell className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Alertas Automáticas (n8n)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cortesía de 30 minutos para corregir tardanzas antes de despachar webhooks por WhatsApp o correo a los padres de familia.
            </p>
          </Card>

          <Card className="p-6 space-y-3 bg-surface-subtle border-slate-100">
            <div className="h-10 w-10 rounded-2xl bg-emerald-100 text-success flex items-center justify-center">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Informes Oficiales en Excel</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Exportación en un clic con dos hojas: Resumen con % de asistencia y Detalle histórico sesión por sesión con autoría de cambios.
            </p>
          </Card>

          <Card className="p-6 space-y-3 bg-surface-subtle border-slate-100">
            <div className="h-10 w-10 rounded-2xl bg-sky-100 text-primary-hover flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Aislamiento Multi-Tenant</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cada institución cuenta con su propio esquema independiente en PostgreSQL (Supabase), garantizando privacidad y seguridad total.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
