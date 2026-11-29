import { useState, useEffect, useCallback, type FormEvent } from 'react';
import { reportsService } from '@/features/reports';
import {
  getApiErrorMessage,
  triggerBlobDownload,
  type PaginationMeta,
} from '@/shared/types/api.types';
import { usersService } from '../services/users.service';
import type {
  CreateUserPayload,
  DocumentType,
  TenantUserRole,
  UpdateUserPayload,
  UserItem,
} from '../interfaces/users.types';

const INITIAL_CREATE_FORM: CreateUserPayload = {
  email: '',
  firstName: '',
  lastName: '',
  documentNumber: '',
  documentType: 'CC',
  role: 'teacher',
  phone: '',
  address: '',
  guardianEmail: '',
  guardianPhone: '',
};

export function useUsersDirectory() {
  const [roleFilter, setRoleFilter] = useState<TenantUserRole>('teacher');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('active');
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);

  const [users, setUsers] = useState<UserItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Create modal
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState<CreateUserPayload>(INITIAL_CREATE_FORM);
  const [isSavingCreate, setIsSavingCreate] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  // Detail / Edit / Retire modal
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);
  const [detailMode, setDetailMode] = useState<'view' | 'edit' | 'retire'>('view');
  const [editForm, setEditForm] = useState<UpdateUserPayload>({});
  const [retireReason, setRetireReason] = useState('');
  const [cancelFutureSessions, setCancelFutureSessions] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [detailFeedback, setDetailFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 5000);
  };

  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const isActiveParam =
        statusFilter === 'active' ? true : statusFilter === 'inactive' ? false : undefined;

      const res = await usersService.getUsers({
        role: roleFilter,
        isActive: isActiveParam,
        search: appliedSearch || undefined,
        page,
        limit: 20,
      });

      setUsers(res.data || []);
      setMeta(res.meta);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar el directorio de usuarios.'));
    } finally {
      setIsLoading(false);
    }
  }, [roleFilter, statusFilter, appliedSearch, page]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void fetchUsers();
    });
    return () => {
      cancelled = true;
    };
  }, [fetchUsers]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchTerm.trim());
  };

  const handleOpenCreate = () => {
    setCreateError(null);
    setCreateForm({
      ...INITIAL_CREATE_FORM,
      role: roleFilter,
      documentType: roleFilter === 'student' ? 'TI' : 'CC',
    });
    setIsCreateOpen(true);
  };

  const handleCreateUser = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsSavingCreate(true);
      setCreateError(null);
      const payload: CreateUserPayload = {
        email: createForm.email.trim(),
        firstName: createForm.firstName.trim(),
        lastName: createForm.lastName.trim(),
        documentNumber: createForm.documentNumber.trim(),
        documentType: createForm.documentType,
        role: createForm.role,
        phone: createForm.phone?.trim() || undefined,
        address: createForm.address?.trim() || undefined,
        ...(createForm.role === 'student'
          ? {
              guardianEmail: createForm.guardianEmail?.trim() || undefined,
              guardianPhone: createForm.guardianPhone?.trim() || undefined,
            }
          : {}),
      };
      const created = await usersService.createUser(payload);
      setIsCreateOpen(false);
      showToast(
        created.activationToken
          ? `${created.message} Token dev: ${created.activationToken}`
          : created.message,
      );
      setRoleFilter(createForm.role);
      setPage(1);
      await fetchUsers();
    } catch (err: unknown) {
      setCreateError(getApiErrorMessage(err, 'Error al crear usuario.'));
    } finally {
      setIsSavingCreate(false);
    }
  };

  const openUserDetail = async (userId: string) => {
    try {
      setDetailFeedback(null);
      setDetailMode('view');
      const fresh = await usersService.getUserById(userId);
      setSelectedUser(fresh);
      setEditForm({
        email: fresh.email,
        firstName: fresh.firstName,
        lastName: fresh.lastName,
        documentNumber: fresh.documentNumber,
        documentType: (fresh.documentType as DocumentType) || 'CC',
        phone: fresh.phone || '',
        address: fresh.address || '',
        guardianEmail: fresh.guardianEmail || '',
        guardianPhone: fresh.guardianPhone || '',
      });
      setRetireReason('');
      setCancelFutureSessions(true);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo consultar el detalle del usuario.'));
    }
  };

  const handleUpdateUser = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    try {
      setIsMutating(true);
      setDetailFeedback(null);
      const updated = await usersService.updateUser(selectedUser.id, {
        email: editForm.email?.trim(),
        firstName: editForm.firstName?.trim(),
        lastName: editForm.lastName?.trim(),
        documentNumber: editForm.documentNumber?.trim(),
        documentType: editForm.documentType,
        phone: editForm.phone?.trim() || undefined,
        address: editForm.address?.trim() || undefined,
        ...(selectedUser.role === 'student'
          ? {
              guardianEmail: editForm.guardianEmail?.trim() ?? '',
              guardianPhone: editForm.guardianPhone?.trim() ?? '',
            }
          : {}),
      });
      setSelectedUser(updated);
      setDetailMode('view');
      setDetailFeedback({ type: 'ok', text: 'Datos actualizados correctamente.' });
      await fetchUsers();
    } catch (err: unknown) {
      setDetailFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudieron actualizar los datos.'),
      });
    } finally {
      setIsMutating(false);
    }
  };

  const handleRetireUser = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    try {
      setIsMutating(true);
      setDetailFeedback(null);
      const res = await usersService.retireUser(selectedUser.id, {
        reason: retireReason.trim() || undefined,
        cancelFutureSessions,
      });
      setSelectedUser(null);
      showToast(res.message);
      await fetchUsers();
    } catch (err: unknown) {
      setDetailFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudo retirar al usuario.'),
      });
    } finally {
      setIsMutating(false);
    }
  };

  const handleReactivateUser = async () => {
    if (!selectedUser) return;
    try {
      setIsMutating(true);
      setDetailFeedback(null);
      const res = await usersService.reactivateUser(selectedUser.id);
      setSelectedUser(null);
      showToast(res.message);
      await fetchUsers();
    } catch (err: unknown) {
      setDetailFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudo reactivar al usuario.'),
      });
    } finally {
      setIsMutating(false);
    }
  };

  const handleResendActivation = async (id: string, name: string) => {
    try {
      const res = await usersService.resendActivation(id);
      showToast(`${res.message} (${name})`);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Error al reenviar activación.'));
    }
  };

  const handleDownloadStudentReport = async (student: UserItem) => {
    try {
      setIsMutating(true);
      const today = new Date().toISOString().slice(0, 10);
      const yearStart = `${new Date().getFullYear()}-01-01`;
      const blob = await reportsService.downloadStudentExcel(student.id, {
        startDate: yearStart,
        endDate: today,
      });
      triggerBlobDownload(
        blob,
        `boletin_${student.firstName}_${student.lastName}_${yearStart}_${today}.xlsx`.replace(
          /\s+/g,
          '_',
        ),
      );
    } catch (err: unknown) {
      setDetailFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No fue posible exportar el boletín individual.'),
      });
    } finally {
      setIsMutating(false);
    }
  };

  return {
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
  };
}
