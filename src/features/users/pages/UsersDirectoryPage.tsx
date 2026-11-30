import React from 'react';
import { Search, Loader2, CheckCircle2 } from 'lucide-react';
import {
  Button,
  Card,
  Input,
  PageHeader,
  SegmentedControl,
  Select,
} from '@/shared/components/ui';
import type { TenantUserRole } from '../interfaces/users.types';
import { useUsersDirectory } from '../hooks/useUsersDirectory';
import { CreateUserSheet } from '../components/CreateUserSheet';
import { UserDetailSheet } from '../components/UserDetailSheet';
import { UsersListSection } from '../components/UsersListSection';

export const UsersDirectoryPage: React.FC = () => {
  const {
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter,
    searchTerm,
    setSearchTerm,
    setPage,
    users,
    meta,
    isLoading,
    error,
    toastMsg,
    isCreateOpen,
    setIsCreateOpen,
    createForm,
    setCreateForm,
    isSavingCreate,
    createError,
    selectedUser,
    setSelectedUser,
    detailMode,
    setDetailMode,
    editForm,
    setEditForm,
    retireReason,
    setRetireReason,
    cancelFutureSessions,
    setCancelFutureSessions,
    isMutating,
    detailFeedback,
    setDetailFeedback,
    fetchUsers,
    handleSearchSubmit,
    handleOpenCreate,
    handleCreateUser,
    openUserDetail,
    handleUpdateUser,
    handleRetireUser,
    handleReactivateUser,
    handleResendActivation,
    handleDownloadStudentReport,
  } = useUsersDirectory();

  const groupTitle =
    roleFilter === 'student'
      ? 'Estudiantes'
      : roleFilter === 'teacher'
        ? 'Docentes'
        : 'Administradores';

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="USUARIOS"
        title="Cada persona, en su lugar."
        subtitle="Administra el acceso y los perfiles de tu comunidad educativa."
        action={
          <Button variant="primary" onClick={handleOpenCreate}>
            Nuevo usuario
          </Button>
        }
      />

      {toastMsg && (
        <Card className="p-3.5 bg-success-soft border-success/20 text-success text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span className="font-medium break-all">{toastMsg}</span>
        </Card>
      )}

      {/* Filtros: Segmented role control + selector de estado + barra de búsqueda */}
      <div className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="w-full sm:max-w-[426px]">
            <SegmentedControl
              options={[
                { value: 'student', label: 'Estudiantes' },
                { value: 'teacher', label: 'Docentes' },
                { value: 'school_admin', label: 'Admins' },
              ]}
              value={roleFilter}
              onChange={(val) => {
                setRoleFilter(val as TenantUserRole);
                setPage(1);
              }}
            />
          </div>

          <div className="w-full sm:w-[196px]">
            <Select
              variant="filter"
              aria-label="Filtrar por estado de usuario"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'all' | 'active' | 'inactive');
                setPage(1);
              }}
              options={[
                { value: 'active', label: 'Estado: Activos' },
                { value: 'inactive', label: 'Estado: Retirados' },
                { value: 'all', label: 'Estado: Todos' },
              ]}
            />
          </div>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <Input
            compact
            aria-label="Buscar usuarios"
            placeholder="Buscar por nombre, correo o documento"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
            className="flex-1 bg-surface border-border-control"
          />
          <Button type="submit" variant="secondary" size="md">
            Buscar
          </Button>
        </form>
      </div>

      {isLoading ? (
        <Card className="p-12 flex flex-col items-center justify-center gap-3">
          <Loader2 className="h-7 w-7 text-primary animate-spin" />
          <p className="text-xs text-text-secondary">Consultando directorio institucional...</p>
        </Card>
      ) : error ? (
        <Card className="p-8 text-center space-y-3">
          <p className="text-sm text-danger font-medium">{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void fetchUsers()}>
            Reintentar
          </Button>
        </Card>
      ) : users.length === 0 ? (
        <Card className="p-10 text-center text-[13px] text-text-secondary">
          No se encontraron usuarios para el filtro seleccionado.
        </Card>
      ) : (
        <UsersListSection
          groupTitle={groupTitle}
          statusFilter={statusFilter}
          users={users}
          meta={meta}
          onSelectUser={(id) => void openUserDetail(id)}
          onResendActivation={(id, name) => void handleResendActivation(id, name)}
          onPageChange={setPage}
        />
      )}

      <CreateUserSheet
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        form={createForm}
        onChange={setCreateForm}
        onSubmit={handleCreateUser}
        isSaving={isSavingCreate}
        error={createError}
      />

      <UserDetailSheet
        selectedUser={selectedUser}
        onClose={() => setSelectedUser(null)}
        detailMode={detailMode}
        onModeChange={setDetailMode}
        detailFeedback={detailFeedback}
        onClearFeedback={() => setDetailFeedback(null)}
        editForm={editForm}
        onEditFormChange={setEditForm}
        onUpdateUser={handleUpdateUser}
        retireReason={retireReason}
        onRetireReasonChange={setRetireReason}
        cancelFutureSessions={cancelFutureSessions}
        onCancelFutureSessionsChange={setCancelFutureSessions}
        onRetireUser={handleRetireUser}
        onReactivateUser={() => void handleReactivateUser()}
        onResendActivation={(id, name) => void handleResendActivation(id, name)}
        onDownloadStudentReport={(student) => void handleDownloadStudentReport(student)}
        isMutating={isMutating}
      />
    </div>
  );
};
