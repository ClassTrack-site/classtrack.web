import { useState, useEffect, useCallback, type FormEvent } from 'react';
import { healthService, type HealthReadyResponse } from '@/shared/services/health.service';
import { getApiErrorMessage, type PaginationMeta } from '@/shared/types/api.types';
import { schoolsService } from '../services/schools.service';
import type {
  CreateInitialAdminPayload,
  CreateSchoolPayload,
  SchoolItem,
} from '../interfaces/schools.types';

const INITIAL_SCHOOL_FORM: CreateSchoolPayload = {
  name: '',
  code: '',
  slug: '',
  timezone: 'America/Bogota',
  contactEmail: '',
  phone: '',
  address: '',
  isActive: true,
};

const INITIAL_ADMIN_FORM: CreateInitialAdminPayload = {
  email: '',
  firstName: '',
  lastName: '',
  documentNumber: '',
  documentType: 'CC',
  phone: '',
  address: '',
};

export function useSuperAdminDashboard() {
  const [schools, setSchools] = useState<SchoolItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const [health, setHealth] = useState<HealthReadyResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [schoolForm, setSchoolForm] = useState<CreateSchoolPayload>(INITIAL_SCHOOL_FORM);
  const [isSavingSchool, setIsSavingSchool] = useState(false);
  const [schoolFormError, setSchoolFormError] = useState<string | null>(null);

  const [selectedSchool, setSelectedSchool] = useState<SchoolItem | null>(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [adminForm, setAdminForm] = useState<CreateInitialAdminPayload>(INITIAL_ADMIN_FORM);
  const [isSavingAdmin, setIsSavingAdmin] = useState(false);
  const [adminMsg, setAdminMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [schoolsRes, healthRes] = await Promise.all([
        schoolsService.getSchools({ page, limit: 20 }),
        healthService.getReady().catch(() => null),
      ]);
      setSchools(schoolsRes.data || []);
      setMeta(schoolsRes.meta);
      setHealth(healthRes);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible consultar los colegios registrados.'));
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void fetchData();
    });
    return () => {
      cancelled = true;
    };
  }, [fetchData]);

  const handleOpenSchoolDetail = async (id: string) => {
    try {
      setIsLoadingDetail(true);
      setAdminMsg(null);
      setAdminForm(INITIAL_ADMIN_FORM);
      const detail = await schoolsService.getSchoolById(id);
      setSelectedSchool(detail);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo obtener el detalle del colegio.'));
    } finally {
      setIsLoadingDetail(false);
    }
  };

  const handleCreateSchool = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsSavingSchool(true);
      setSchoolFormError(null);
      await schoolsService.createSchool({
        ...schoolForm,
        code: schoolForm.code.trim().toUpperCase(),
        slug: schoolForm.slug.trim().toLowerCase(),
        contactEmail: schoolForm.contactEmail?.trim() || undefined,
        phone: schoolForm.phone?.trim() || undefined,
        address: schoolForm.address?.trim() || undefined,
      });
      setIsCreateOpen(false);
      setSchoolForm(INITIAL_SCHOOL_FORM);
      setPage(1);
      await fetchData();
    } catch (err: unknown) {
      setSchoolFormError(getApiErrorMessage(err, 'No se pudo provisionar el colegio.'));
    } finally {
      setIsSavingSchool(false);
    }
  };

  const handleCreateInitialAdmin = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSchool) return;
    try {
      setIsSavingAdmin(true);
      setAdminMsg(null);
      const res = await schoolsService.createInitialAdmin(selectedSchool.id, {
        ...adminForm,
        phone: adminForm.phone?.trim() || undefined,
        address: adminForm.address?.trim() || undefined,
      });
      setAdminMsg({
        type: 'ok',
        text: res.activationToken
          ? `${res.message} Token dev: ${res.activationToken}`
          : res.message,
      });
      setAdminForm(INITIAL_ADMIN_FORM);
    } catch (err: unknown) {
      setAdminMsg({
        type: 'err',
        text: getApiErrorMessage(err, 'No fue posible crear el administrador inicial.'),
      });
    } finally {
      setIsSavingAdmin(false);
    }
  };

  return {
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
  };
}
