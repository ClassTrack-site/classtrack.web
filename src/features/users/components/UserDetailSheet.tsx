import React from 'react';
import { BottomSheet, Button } from '@/shared/components/ui';
import { CheckCircle2, AlertCircle, Edit3, UserMinus, UserCheck } from 'lucide-react';
import type { UpdateUserPayload, UserItem } from '../interfaces/users.types';
import { UserSummaryView } from './UserSummaryView';
import { UserEditForm } from './UserEditForm';
import { UserRetireForm } from './UserRetireForm';

interface UserDetailSheetProps {
  selectedUser: UserItem | null;
  onClose: () => void;
  detailMode: 'view' | 'edit' | 'retire';
  onModeChange: (mode: 'view' | 'edit' | 'retire') => void;
  detailFeedback: { type: 'ok' | 'err'; text: string } | null;
  onClearFeedback: () => void;
  editForm: UpdateUserPayload;
  onEditFormChange: React.Dispatch<React.SetStateAction<UpdateUserPayload>>;
  onUpdateUser: (e: React.FormEvent) => void;
  retireReason: string;
  onRetireReasonChange: (value: string) => void;
  cancelFutureSessions: boolean;
  onCancelFutureSessionsChange: (value: boolean) => void;
  onRetireUser: (e: React.FormEvent) => void;
  onReactivateUser: () => void;
  onResendActivation: (id: string, name: string) => void;
  onDownloadStudentReport: (student: UserItem) => void;
  isMutating: boolean;
}

export const UserDetailSheet: React.FC<UserDetailSheetProps> = ({
  selectedUser,
  onClose,
  detailMode,
  onModeChange,
  detailFeedback,
  onClearFeedback,
  editForm,
  onEditFormChange,
  onUpdateUser,
  retireReason,
  onRetireReasonChange,
  cancelFutureSessions,
  onCancelFutureSessionsChange,
  onRetireUser,
  onReactivateUser,
  onResendActivation,
  onDownloadStudentReport,
  isMutating,
}) => {
  return (
    <BottomSheet
      isOpen={!!selectedUser}
      onClose={onClose}
      title={selectedUser ? `${selectedUser.firstName} ${selectedUser.lastName}` : ''}
      subtitle={
        selectedUser
          ? `${selectedUser.role.toUpperCase()} • ${selectedUser.documentType} ${selectedUser.documentNumber}`
          : ''
      }
    >
      {selectedUser && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            <Button
              size="sm"
              variant={detailMode === 'view' ? 'primary' : 'outline'}
              onClick={() => {
                onModeChange('view');
                onClearFeedback();
              }}
            >
              Resumen
            </Button>
            <Button
              size="sm"
              variant={detailMode === 'edit' ? 'primary' : 'outline'}
              leftIcon={<Edit3 className="h-3.5 w-3.5" />}
              onClick={() => {
                onModeChange('edit');
                onClearFeedback();
              }}
            >
              Editar Datos
            </Button>
            {selectedUser.isActive ? (
              <Button
                size="sm"
                variant={detailMode === 'retire' ? 'danger' : 'outline'}
                leftIcon={<UserMinus className="h-3.5 w-3.5" />}
                onClick={() => {
                  onModeChange('retire');
                  onClearFeedback();
                }}
              >
                Retirar
              </Button>
            ) : (
              <Button
                size="sm"
                variant="secondary"
                leftIcon={<UserCheck className="h-3.5 w-3.5" />}
                isLoading={isMutating}
                onClick={onReactivateUser}
              >
                Reactivar Cuenta
              </Button>
            )}
          </div>

          {detailFeedback && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                detailFeedback.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              {detailFeedback.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{detailFeedback.text}</span>
            </div>
          )}

          {detailMode === 'view' && (
            <UserSummaryView
              user={selectedUser}
              isMutating={isMutating}
              onResendActivation={onResendActivation}
              onDownloadStudentReport={onDownloadStudentReport}
            />
          )}

          {detailMode === 'edit' && (
            <UserEditForm
              user={selectedUser}
              editForm={editForm}
              onChange={onEditFormChange}
              onSubmit={onUpdateUser}
              isMutating={isMutating}
            />
          )}

          {detailMode === 'retire' && (
            <UserRetireForm
              user={selectedUser}
              retireReason={retireReason}
              onReasonChange={onRetireReasonChange}
              cancelFutureSessions={cancelFutureSessions}
              onCancelFutureSessionsChange={onCancelFutureSessionsChange}
              onSubmit={onRetireUser}
              isMutating={isMutating}
            />
          )}
        </div>
      )}
    </BottomSheet>
  );
};
