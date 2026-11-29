import React from 'react';
import { Button, Card, Input, SegmentedControl } from '@/shared/components/ui';
import { Search, UserPlus, Loader2, CheckCircle2 } from 'lucide-react';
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
    roleFilter === 'teacher'
      ? 'Cuerpo Docente Institucional'
      : roleFilter === 'student'
        ? 'Estudiantes del Colegio'
        : 'Administradores de Colegio';

  return (
    <div className="space-y-5 max-w-2xl md:max-w-5xl mx-auto pb-12">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Directorio de Usuarios
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Docentes, estudiantes, administradores y contacto de acudientes
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          leftIcon={<UserPlus className="h-4 w-4" />}
          onClick={handleOpenCreate}
        >
          Nuevo Usuario
        </Button>
      </div>

      {toastMsg && (
        <Card className="p-3.5 bg-emerald-50 border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span className="font-semibold break-all">{toastMsg}</span>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
        <div className="md:col-span-2">
          <SegmentedControl
            options={[
              { value: 'teacher', label: 'Docentes' },
              { value: 'student', label: 'Estudiantes' },
              { value: 'school_admin', label: 'Admins' },
            ]}
            value={roleFilter}
            onChange={(val) => {
              setRoleFilter(val as TenantUserRole);
              setPage(1);
            }}
          />
        </div>
        <SegmentedControl
          size="sm"
          options={[
            { value: 'active', label: 'Activos' },
            { value: 'inactive', label: 'Retirados' },
            { value: 'all', label: 'Todos' },
          ]}
          value={statusFilter}
          onChange={(val) => {
            setStatusFilter(val as 'all' | 'active' | 'inactive');
            setPage(1);
          }}
        />
      </div>

      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <Input
          aria-label="Buscar usuarios"
          placeholder="Buscar por nombre, correo o documento..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          leftIcon={<Search className="h-4 w-4" />}
          className="flex-1"
        />
        <Button type="submit" variant="secondary" size="md">
          Buscar
        </Button>
      </form>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[250px] gap-2">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Consultando registros institucionales...</p>
        </div>
      ) : error ? (
        <Card className="p-6 text-center space-y-2">
          <p className="text-sm text-rose-600 font-medium">{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void fetchUsers()}>
            Reintentar
          </Button>
        </Card>
      ) : users.length === 0 ? (
        <Card className="p-8 text-center text-xs text-slate-500">
          No se encontraron usuarios para el filtro seleccionado.
        </Card>
      ) : (
        <UsersListSection
          groupTitle={groupTitle}
          roleFilter={roleFilter}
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
