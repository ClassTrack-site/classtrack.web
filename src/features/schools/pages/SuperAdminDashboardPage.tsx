import React from 'react';
import { Card, Badge, Button, InsetGroup, InsetItem } from '@/shared/components/ui';
import {
  Building2,
  Plus,
  Loader2,
  Activity,
  Database,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useSuperAdminDashboard } from '../hooks/useSuperAdminDashboard';
import { CreateSchoolSheet } from '../components/CreateSchoolSheet';
import { SchoolDetailSheet } from '../components/SchoolDetailSheet';

export const SuperAdminDashboardPage: React.FC = () => {
  const {
    schools,
    meta,
    setPage,
    health,
    isLoading,
    error,
    isCreateOpen,
    setIsCreateOpen,
    schoolForm,
    setSchoolForm,
    isSavingSchool,
    schoolFormError,
    setSchoolFormError,
    selectedSchool,
    setSelectedSchool,
    isLoadingDetail,
    adminForm,
    setAdminForm,
    isSavingAdmin,
    adminMsg,
    fetchData,
    handleOpenSchoolDetail,
    handleCreateSchool,
    handleCreateInitialAdmin,
  } = useSuperAdminDashboard();

  const activeSchoolsCount = schools.filter((s) => s.isActive).length;

  return (
    <div className="space-y-5 max-w-2xl md:max-w-5xl mx-auto pb-12">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Super Administrador SaaS
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Aprovisionamiento multi-tenant, administrador inicial y salud de plataforma
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => void fetchData()}
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            Refrescar
          </Button>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => {
              setSchoolFormError(null);
              setIsCreateOpen(true);
            }}
          >
            Nuevo Colegio
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="p-4 space-y-1">
          <span className="text-xs font-semibold text-slate-500">Colegios Registrados</span>
          <p className="text-2xl font-black text-slate-900">{meta?.total ?? schools.length}</p>
          <span className="text-[10px] text-emerald-600 font-bold">
            {schools.length > 0 ? `${activeSchoolsCount} activos en esta página` : 'Sin registros'}
          </span>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">PostgreSQL / Esquemas</span>
            <Database className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-black text-slate-900">
            {health?.database.status === 'connected' ? `${health.database.latencyMs} ms` : 'N/D'}
          </p>
          <span className="text-[10px] text-slate-500 font-medium">
            {health
              ? `Estado: ${health.status.toUpperCase()} • ${health.environment}`
              : 'Consultando /health/ready'}
          </span>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Integraciones &amp; Cron</span>
            <Activity className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-base font-extrabold text-slate-900 pt-1">
            n8n: {health?.integrations.n8nConfigured ? 'Configurado' : 'Sin webhook'}
          </p>
          <span className="text-[10px] text-slate-500 font-medium">
            Cron: {health?.cronWorker.cronEnabled ? health.cronWorker.lastStatus : 'Deshabilitado'} • RAM:{' '}
            {health ? `${health.memory.heapUsedMb} MB` : 'N/D'}
          </span>
        </Card>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[200px] gap-2">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Cargando colegios contratantes...</p>
        </div>
      ) : error ? (
        <Card className="p-6 text-center space-y-2">
          <p className="text-sm text-rose-600 font-medium">{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void fetchData()}>
            Reintentar
          </Button>
        </Card>
      ) : (
        <>
          <InsetGroup
            title="Colegios Contratantes"
            footer="Toca cualquier colegio para ver detalles o registrar su Administrador Inicial (POST /schools/:id/initial-admin)."
          >
            {schools.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
                No hay colegios creados todavía.
              </div>
            ) : (
              schools.map((school) => (
                <InsetItem
                  key={school.id}
                  clickable
                  onClick={() => void handleOpenSchoolDetail(school.id)}
                  title={`${school.name} (${school.code})`}
                  subtitle={`Slug: ${school.slug} • Esquema: ${school.schemaName} • Zona: ${school.timezone}${school.contactEmail ? ` • ${school.contactEmail}` : ''}`}
                  icon={<Building2 className="h-4 w-4" />}
                  trailing={
                    <div className="flex items-center gap-2">
                      <Badge variant={school.isActive ? 'present' : 'neutral'} size="sm">
                        {school.isActive ? 'Activo' : 'Inactivo'}
                      </Badge>
                    </div>
                  }
                />
              ))
            )}
          </InsetGroup>

          {meta && meta.totalPages > 1 && (
            <div className="flex items-center justify-between px-2">
              <Button
                size="sm"
                variant="outline"
                disabled={!meta.hasPrevPage}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                leftIcon={<ChevronLeft className="h-4 w-4" />}
              >
                Anterior
              </Button>
              <span className="text-xs font-semibold text-slate-500">
                Página {meta.page} de {meta.totalPages}
              </span>
              <Button
                size="sm"
                variant="outline"
                disabled={!meta.hasNextPage}
                onClick={() => setPage((p) => p + 1)}
                rightIcon={<ChevronRight className="h-4 w-4" />}
              >
                Siguiente
              </Button>
            </div>
          )}
        </>
      )}

      <CreateSchoolSheet
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        form={schoolForm}
        onChange={setSchoolForm}
        onSubmit={handleCreateSchool}
        isSaving={isSavingSchool}
        error={schoolFormError}
      />

      <SchoolDetailSheet
        selectedSchool={selectedSchool}
        isLoadingDetail={isLoadingDetail}
        onClose={() => setSelectedSchool(null)}
        adminForm={adminForm}
        onAdminFormChange={setAdminForm}
        onSubmitAdmin={handleCreateInitialAdmin}
        isSavingAdmin={isSavingAdmin}
        adminMsg={adminMsg}
      />
    </div>
  );
};
