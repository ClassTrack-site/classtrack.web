import React from 'react';
import { Card, Badge } from '@/shared/components/ui';
import { School, CheckCircle2, Users, Lock } from 'lucide-react';

export const LandingRolesSection: React.FC = () => {
  return (
    <section id="roles" className="py-16 px-4 max-w-6xl mx-auto space-y-12">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <Badge variant="sky">Matriz de Acceso</Badge>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Una experiencia a la medida de cada rol
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Permisos estrictos y vistas optimizadas para el personal académico.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-5 space-y-2 text-center bg-white">
          <div className="h-12 w-12 rounded-2xl bg-sky-100 text-primary mx-auto flex items-center justify-center">
            <School className="h-6 w-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Rector / Admin</h4>
          <p className="text-xs text-slate-500">
            Gestión total de usuarios, grupos, aulas, horarios semanales, calendario escolar y reportes analíticos.
          </p>
        </Card>

        <Card className="p-5 space-y-2 text-center bg-white">
          <div className="h-12 w-12 rounded-2xl bg-emerald-100 text-success mx-auto flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Director de Grupo</h4>
          <p className="text-xs text-slate-500">
            Monitoreo integral de todas las materias de su salón y facultad de corregir asistencia <strong>sin límite de 72h</strong>.
          </p>
        </Card>

        <Card className="p-5 space-y-2 text-center bg-white">
          <div className="h-12 w-12 rounded-2xl bg-amber-100 text-warning mx-auto flex items-center justify-center">
            <Users className="h-6 w-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Docente Titular</h4>
          <p className="text-xs text-slate-500">
            Vista &quot;Mis Clases de Hoy&quot;, planilla rápida táctil de asistencia y control de ventana cronológica de 72 horas.
          </p>
        </Card>

        <Card className="p-5 space-y-2 text-center bg-white">
          <div className="h-12 w-12 rounded-2xl bg-purple-100 text-purple-600 mx-auto flex items-center justify-center">
            <Lock className="h-6 w-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Super Admin SaaS</h4>
          <p className="text-xs text-slate-500">
            Aprovisionamiento automático de nuevos colegios con esquemas DDL en la base de datos de la nube.
          </p>
        </Card>
      </div>
    </section>
  );
};
