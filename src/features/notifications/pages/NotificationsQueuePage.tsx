import React from 'react';
import { Card, Badge, Button, InsetGroup, InsetItem } from '@/shared/components/ui';
import {
  Bell,
  Send,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Activity,
} from 'lucide-react';
import { useNotificationsQueue } from '../hooks/useNotificationsQueue';

export const NotificationsQueuePage: React.FC = () => {
  const {
    health,
    isLoadingHealth,
    isProcessing,
    isRetrying,
    retryResult,
    activeResult,
    error,
    handleProcessPending,
    handleRetryFailed,
  } = useNotificationsQueue();

  return (
    <div className="space-y-5 max-w-2xl md:max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
          Cola de Notificaciones (n8n)
        </h1>
        <p className="text-xs text-slate-500 font-medium">
          Despacho manual de alertas de inasistencia, correcciones, activaciones y reintento de envíos fallidos
        </p>
      </div>

      <InsetGroup title="Estado del Worker & Webhook">
        <InsetItem
          title="Integración Webhook n8n"
          subtitle="Canal saliente para correos de activación, inasistencias (30 min) y recuperaciones"
          icon={<Bell className="h-4 w-4" />}
          trailing={
            isLoadingHealth ? (
              <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
            ) : (
              <Badge variant={health?.integrations.n8nConfigured ? 'present' : 'warning'} size="sm">
                {health?.integrations.n8nConfigured ? 'Configurado' : 'No configurado'}
              </Badge>
            )
          }
        />
        <InsetItem
          title="Cron Automático (cada 5 min)"
          subtitle={
            health?.cronWorker.lastRunAt
              ? `Última ejecución: ${new Date(health.cronWorker.lastRunAt).toLocaleString('es-CO')} (${health.cronWorker.lastStatus})`
              : 'Sin ejecuciones registradas en el ciclo actual'
          }
          icon={<Activity className="h-4 w-4" />}
          iconBg="bg-emerald-100 text-emerald-700"
          trailing={
            <Badge variant={health?.cronWorker.cronEnabled ? 'sky' : 'neutral'} size="sm">
              {health?.cronWorker.cronEnabled ? 'Activo' : 'Pausado'}
            </Badge>
          }
        />
      </InsetGroup>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="p-5 space-y-3">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-sky-100 text-primary flex items-center justify-center shrink-0">
              <Send className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Procesar Trabajos Pendientes</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Ejecuta de inmediato el despacho de alertas cuya ventana de espera ya venció (POST /notifications/process-pending).
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            className="w-full"
            onClick={() => void handleProcessPending()}
            isLoading={isProcessing}
            leftIcon={<Send className="h-4 w-4" />}
          >
            Procesar Pendientes Ahora
          </Button>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Reencolar y Reintentar Fallidos</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Restablece notificaciones fallidas vigentes de las últimas 48h o activaciones pendientes y las reenvía (POST /notifications/retry-failed).
              </p>
            </div>
          </div>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => void handleRetryFailed()}
            isLoading={isRetrying}
            leftIcon={<RotateCcw className="h-4 w-4" />}
          >
            Reintentar Fallidos
          </Button>
        </Card>
      </div>

      {error && (
        <Card className="p-4 bg-rose-50 border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {activeResult && (
        <Card className="p-5 bg-emerald-50/70 border-emerald-200 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <h3 className="text-sm font-bold">
              {retryResult
                ? `Reencolados: ${retryResult.requeued} trabajos • Resultado del despacho`
                : 'Procesamiento completado'}
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
            <div className="bg-white rounded-xl p-2.5 border border-emerald-100">
              <p className="text-lg font-black text-slate-900">{activeResult.totalProcessed}</p>
              <p className="text-[11px] text-slate-500 font-semibold">Procesados</p>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-emerald-100">
              <p className="text-lg font-black text-success">{activeResult.sent}</p>
              <p className="text-[11px] text-slate-500 font-semibold">Enviados</p>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-emerald-100">
              <p className="text-lg font-black text-slate-500">{activeResult.cancelled}</p>
              <p className="text-[11px] text-slate-500 font-semibold">Cancelados</p>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-emerald-100">
              <p className="text-lg font-black text-danger">{activeResult.failed}</p>
              <p className="text-[11px] text-slate-500 font-semibold">Fallidos</p>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-emerald-100">
              <p className="text-lg font-black text-amber-600">{activeResult.expired ?? 0}</p>
              <p className="text-[11px] text-slate-500 font-semibold">Expirados</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
