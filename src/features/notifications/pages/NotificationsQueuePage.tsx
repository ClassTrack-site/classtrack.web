import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button, Card, PageHeader, StatCard } from '@/shared/components/ui';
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

  const lastRunDate = health?.cronWorker.lastRunAt ? new Date(health.cronWorker.lastRunAt) : null;
  const lastRunTime = lastRunDate
    ? lastRunDate.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })
    : 'N/D';
  const lastRunDay = lastRunDate
    ? lastRunDate.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })
    : 'Sin ejecuciones en el ciclo actual';

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="NOTIFICACIONES"
        title="Mantén a todos al tanto."
        subtitle="Supervisa el procesamiento de las notificaciones automáticas."
      />

      {/* 3 tarjetas superiores de estado (Figma 13 · Notificaciones) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Webhook de notificaciones"
          value={
            isLoadingHealth
              ? '...'
              : health?.integrations.n8nConfigured
                ? 'Conectado'
                : 'No configurado'
          }
          valueTone={health?.integrations.n8nConfigured ? 'success' : 'warning'}
          caption={health?.integrations.n8nConfigured ? 'Integración disponible' : 'Revisar n8n'}
        />
        <StatCard
          label="Procesamiento automático"
          value={isLoadingHealth ? '...' : health?.cronWorker.cronEnabled ? 'Activo' : 'Pausado'}
          valueTone={health?.cronWorker.cronEnabled ? 'success' : 'default'}
          caption="Cada 5 minutos"
        />
        <StatCard label="Última ejecución" value={lastRunTime} caption={lastRunDay} />
      </div>

      {/* Acciones de procesamiento manual */}
      <Card className="p-6 space-y-5">
        <div>
          <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
            Mensajes que llegan a tiempo.
          </h2>
          <p className="text-[12px] text-text-secondary mt-1.5">
            Procesa las notificaciones pendientes o reintenta los envíos fallidos vigentes.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="primary"
              onClick={() => void handleProcessPending()}
              isLoading={isProcessing}
            >
              Procesar pendientes
            </Button>
            <Button
              type="button"
              variant="subtle"
              onClick={() => void handleRetryFailed()}
              isLoading={isRetrying}
            >
              Reintentar fallidos
            </Button>
          </div>
          <p className="text-[11px] text-text-secondary">
            Reintentos: últimas 48 horas y activaciones pendientes.
          </p>
        </div>
      </Card>

      {error && (
        <Card className="p-4 bg-danger-soft text-danger text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {/* Resultado del último procesamiento */}
      <Card className="p-6 space-y-5">
        <div>
          <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
            Resultado del último procesamiento
          </h2>
          <p className="text-[11px] text-text-secondary mt-1.5">
            {activeResult
              ? retryResult
                ? `Ejecución con ${retryResult.requeued} trabajos reencolados`
                : 'Ejecución manual completada'
              : 'Ejecuta un procesamiento manual para ver el resumen de despacho'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="bg-surface-subtle rounded-[12px] p-4">
            <p className="text-[11px] font-medium text-text-secondary">Procesados</p>
            <p className="text-[28px] font-semibold text-text-primary tabular-nums mt-2">
              {activeResult ? activeResult.totalProcessed : '—'}
            </p>
          </div>
          <div className="bg-surface-subtle rounded-[12px] p-4">
            <p className="text-[11px] font-medium text-text-secondary">Enviados</p>
            <p className="text-[28px] font-semibold text-success tabular-nums mt-2">
              {activeResult ? activeResult.sent : '—'}
            </p>
          </div>
          <div className="bg-surface-subtle rounded-[12px] p-4">
            <p className="text-[11px] font-medium text-text-secondary">Cancelados</p>
            <p className="text-[28px] font-semibold text-text-body tabular-nums mt-2">
              {activeResult ? activeResult.cancelled : '—'}
            </p>
          </div>
          <div className="bg-surface-subtle rounded-[12px] p-4">
            <p className="text-[11px] font-medium text-text-secondary">Fallidos</p>
            <p className="text-[28px] font-semibold text-danger tabular-nums mt-2">
              {activeResult ? activeResult.failed : '—'}
            </p>
          </div>
          <div className="bg-surface-subtle rounded-[12px] p-4 col-span-2 sm:col-span-1">
            <p className="text-[11px] font-medium text-text-secondary">Expirados</p>
            <p className="text-[28px] font-semibold text-text-body tabular-nums mt-2">
              {activeResult ? (activeResult.expired ?? 0) : '—'}
            </p>
          </div>
        </div>

        <p className="text-[11px] text-text-secondary">
          Las alertas de inasistencia contemplan una cortesía de 30 minutos.
        </p>
      </Card>
    </div>
  );
};
