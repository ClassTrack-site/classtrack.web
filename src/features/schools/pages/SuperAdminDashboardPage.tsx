import React, { useMemo, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button, Card, PageHeader, StatCard } from '@/shared/components/ui';
import { useSuperAdminDashboard } from '../hooks/useSuperAdminDashboard';
import { CreateSchoolSheet } from '../components/CreateSchoolSheet';
import { SchoolDetailSheet } from '../components/SchoolDetailSheet';
import { SchoolsDirectoryTable } from '../components/SchoolsDirectoryTable';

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

  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return schools;
    return schools.filter(
      (s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q),
    );
  }, [schools, searchQuery]);

  const totalSchools = meta?.total ?? schools.length;
  const activeCount = schools.filter((s) => s.isActive).length;

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="COLEGIOS"
        title="Tu plataforma, en perspectiva."
        subtitle="Administra las instituciones y el estado de ClassTrack."
        action={
          <Button
            variant="primary"
            onClick={() => {
              setSchoolFormError(null);
              setIsCreateOpen(true);
            }}
          >
            Nuevo colegio
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Colegios registrados"
          value={totalSchools}
          caption="Instituciones en ClassTrack"
        />
        <StatCard
          label="Colegios activos"
          value={activeCount}
          caption={`De los ${schools.length} en esta página`}
        />
        <StatCard
          label="Base de datos"
          value={health?.database.status === 'connected' ? `${health.database.latencyMs} ms` : 'N/D'}
          caption="Latencia PostgreSQL"
        />
        <StatCard
          highlighted
          label="Entorno"
          value={health?.environment === 'production' ? 'Producción' : health?.environment || 'Activo'}
          caption={
            health?.integrations.n8nConfigured
              ? 'Servicios conectados · n8n listo'
              : 'Servicios conectados'
          }
        />
      </div>

      {isLoading ? (
        <Card className="p-12 flex flex-col items-center justify-center gap-3">
          <Loader2 className="h-7 w-7 text-primary animate-spin" />
          <p className="text-xs text-text-secondary">Cargando colegios registrados...</p>
        </Card>
      ) : error ? (
        <Card className="p-8 text-center space-y-3">
          <p className="text-sm text-danger font-medium">{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void fetchData()}>
            Reintentar
          </Button>
        </Card>
      ) : (
        <SchoolsDirectoryTable
          schools={filteredSchools}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          meta={meta}
          totalSchools={totalSchools}
          onSelectSchool={(id) => void handleOpenSchoolDetail(id)}
          onPageChange={setPage}
        />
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
