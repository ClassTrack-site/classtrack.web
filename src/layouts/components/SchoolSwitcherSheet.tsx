import React from 'react';
import { BottomSheet, Badge, InsetGroup, InsetItem } from '@/shared/components/ui';
import type { UserSchoolProfile } from '@/shared/types/auth.types';
import { Building2 } from 'lucide-react';

interface SchoolSwitcherSheetProps {
  isOpen: boolean;
  onClose: () => void;
  availableProfiles: UserSchoolProfile[];
  activeProfile: UserSchoolProfile | null;
  onSwitchProfile: (profile: UserSchoolProfile) => void;
}

export const SchoolSwitcherSheet: React.FC<SchoolSwitcherSheetProps> = ({
  isOpen,
  onClose,
  availableProfiles,
  activeProfile,
  onSwitchProfile,
}) => {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Cambiar de colegio"
      subtitle="Selecciona la institución con la que deseas operar"
    >
      <div className="space-y-3">
        <InsetGroup>
          {availableProfiles.map((profile) => {
            const isCurrent = profile.schoolId === activeProfile?.schoolId;
            return (
              <InsetItem
                key={profile.schoolId}
                title={profile.schoolName}
                subtitle={`Rol: ${profile.role}`}
                icon={<Building2 className="h-4 w-4" />}
                clickable={!isCurrent}
                onClick={() => {
                  onSwitchProfile(profile);
                  onClose();
                }}
                trailing={
                  isCurrent ? (
                    <Badge variant="present" size="sm">
                      Activo
                    </Badge>
                  ) : (
                    <Badge variant="neutral" size="sm">
                      Seleccionar
                    </Badge>
                  )
                }
              />
            );
          })}
        </InsetGroup>
      </div>
    </BottomSheet>
  );
};
