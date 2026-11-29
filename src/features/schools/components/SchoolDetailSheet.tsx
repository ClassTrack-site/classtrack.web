import React from 'react';
import { BottomSheet, Button, Input, Select } from '@/shared/components/ui';
import { Loader2, UserPlus, CheckCircle2, AlertCircle } from 'lucide-react';
import type { CreateInitialAdminPayload, SchoolItem } from '../interfaces/schools.types';

interface SchoolDetailSheetProps {
  selectedSchool: SchoolItem | null;
  isLoadingDetail: boolean;
  onClose: () => void;
  adminForm: CreateInitialAdminPayload;
  onAdminFormChange: React.Dispatch<React.SetStateAction<CreateInitialAdminPayload>>;
  onSubmitAdmin: (e: React.FormEvent) => void;
  isSavingAdmin: boolean;
  adminMsg: { type: 'ok' | 'err'; text: string } | null;
}

export const SchoolDetailSheet: React.FC<SchoolDetailSheetProps> = ({
  selectedSchool,
  isLoadingDetail,
  onClose,
  adminForm,
  onAdminFormChange,
  onSubmitAdmin,
  isSavingAdmin,
  adminMsg,
}) => {
  return (
    <BottomSheet
      isOpen={!!selectedSchool || isLoadingDetail}
      onClose={onClose}
      title={selectedSchool?.name || 'Detalle del Colegio'}
      subtitle={selectedSchool ? `Esquema: ${selectedSchool.schemaName} • ${selectedSchool.timezone}` : ''}
    >
      {isLoadingDetail ? (
        <div className="py-10 flex justify-center">
          <Loader2 className="h-6 w-6 text-primary animate-spin" />
        </div>
      ) : (
        selectedSchool && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <div>
                <span className="text-slate-400 block">Código</span>
                <span className="font-bold text-slate-800">{selectedSchool.code}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Slug</span>
                <span className="font-bold text-slate-800">{selectedSchool.slug}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Correo</span>
                <span className="font-bold text-slate-800">{selectedSchool.contactEmail || 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Teléfono</span>
                <span className="font-bold text-slate-800">{selectedSchool.phone || 'N/A'}</span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-3">
              <div className="flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-primary" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Registrar Administrador Inicial del Colegio
                </h4>
              </div>
              <form onSubmit={onSubmitAdmin} className="space-y-2.5">
                <Input
                  label="Correo Electrónico *"
                  type="email"
                  required
                  placeholder="rectoria@colegio.edu.co"
                  value={adminForm.email}
                  onChange={(e) => onAdminFormChange((f) => ({ ...f, email: e.target.value }))}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Input
                    label="Nombres *"
                    required
                    value={adminForm.firstName}
                    onChange={(e) => onAdminFormChange((f) => ({ ...f, firstName: e.target.value }))}
                  />
                  <Input
                    label="Apellidos *"
                    required
                    value={adminForm.lastName}
                    onChange={(e) => onAdminFormChange((f) => ({ ...f, lastName: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Select
                    label="Tipo Documento"
                    value={adminForm.documentType || 'CC'}
                    onChange={(e) =>
                      onAdminFormChange((f) => ({
                        ...f,
                        documentType: e.target.value as CreateInitialAdminPayload['documentType'],
                      }))
                    }
                    options={[
                      { value: 'CC', label: 'CC' },
                      { value: 'CE', label: 'CE' },
                      { value: 'PA', label: 'Pasaporte' },
                      { value: 'TI', label: 'TI' },
                    ]}
                  />
                  <Input
                    label="Número Documento *"
                    required
                    value={adminForm.documentNumber}
                    onChange={(e) =>
                      onAdminFormChange((f) => ({ ...f, documentNumber: e.target.value }))
                    }
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Input
                    label="Teléfono"
                    value={adminForm.phone || ''}
                    onChange={(e) => onAdminFormChange((f) => ({ ...f, phone: e.target.value }))}
                  />
                  <Input
                    label="Dirección"
                    value={adminForm.address || ''}
                    onChange={(e) => onAdminFormChange((f) => ({ ...f, address: e.target.value }))}
                  />
                </div>

                {adminMsg && (
                  <div
                    className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                      adminMsg.type === 'ok'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    {adminMsg.type === 'ok' ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0" />
                    )}
                    <span className="break-all">{adminMsg.text}</span>
                  </div>
                )}

                <Button type="submit" variant="primary" className="w-full" isLoading={isSavingAdmin}>
                  Crear Administrador Inicial
                </Button>
              </form>
            </div>
          </div>
        )
      )}
    </BottomSheet>
  );
};
