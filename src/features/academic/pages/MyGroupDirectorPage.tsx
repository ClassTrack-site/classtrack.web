import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, AlertCircle } from 'lucide-react';
import { Badge, Button, Card, PageHeader } from '@/shared/components/ui';
import { useMyGroupDirector } from '../hooks/useMyGroupDirector';
import { GroupDirectorListCard } from '../components/GroupDirectorListCard';
import { GroupGuardianPanel } from '../components/GroupGuardianPanel';
import { StudentGuardianSheet } from '../components/StudentGuardianSheet';

export const MyGroupDirectorPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    group,
    students,
    groupSessions,
    selectedStudent,
    studentProfile,
    isLoadingStudentProfile,
    activeTab,
    setActiveTab,
    isLoading,
    isDownloading,
    isDownloadingStudent,
    error,
    fetchGroupData,
    handleOpenStudentDetail,
    downloadGroupReport,
    downloadStudentBoletin,
  } = useMyGroupDirector();

  const [studentQuery, setStudentQuery] = useState('');
  const [isMobileGuardianOpen, setIsMobileGuardianOpen] = useState(false);

  const filteredStudents = useMemo(() => {
    const q = studentQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (st) =>
        `${st.firstName} ${st.lastName}`.toLowerCase().includes(q) ||
        st.documentNumber.toLowerCase().includes(q),
    );
  }, [students, studentQuery]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-2">
        <Loader2 className="h-7 w-7 text-primary animate-spin" />
        <p className="text-xs text-text-secondary font-medium">Cargando directorio de tu grupo...</p>
      </div>
    );
  }

  if (!group) {
    return (
      <Card className="p-8 text-center space-y-3 max-w-md mx-auto">
        <p className="text-sm text-text-primary font-medium">
          {error || 'No tienes un grupo asignado como director.'}
        </p>
        <Button size="sm" variant="secondary" onClick={() => void fetchGroupData()}>
          Reintentar
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="MI GRUPO"
        title="Un grupo. Muchas posibilidades."
        subtitle={`Acompaña a los estudiantes de ${group.name} y a sus familias.`}
        action={
          <Button
            variant="primary"
            disabled={isDownloading}
            onClick={() => void downloadGroupReport()}
            isLoading={isDownloading}
          >
            Exportar consolidado
          </Button>
        }
      />

      {error && (
        <Card className="p-4 bg-danger-soft text-danger text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {/* Tarjeta resumen horizontal del grupo (Figma 15 · Dirección de grupo) */}
      <Card className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
        <div className="sm:border-r sm:border-border-control sm:pr-6">
          <p className="text-[36px] sm:text-[42px] font-semibold text-primary leading-none tracking-tight">
            {group.name}
          </p>
          <p className="text-[13px] text-text-secondary mt-2">
            Grado {group.grade} · Año lectivo {group.schoolYear}
          </p>
        </div>

        <div>
          <p className="text-[34px] font-semibold text-text-primary leading-none tabular-nums">
            {students.length}
          </p>
          <p className="text-[12px] text-text-secondary mt-2">Estudiantes matriculados</p>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[18px] font-semibold text-text-primary">
              {group.directorFirstName
                ? `${group.directorFirstName} ${group.directorLastName}`
                : 'Dirección asignada'}
            </p>
            <p className="text-[12px] text-text-secondary mt-1">Director/a de grupo</p>
          </div>
          <Badge variant="present" size="sm">
            Grupo activo
          </Badge>
        </div>
      </Card>

      {/* Split Estudiantes / Sesiones + Panel de acudiente */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8">
          <GroupDirectorListCard
            activeTab={activeTab}
            onTabChange={setActiveTab}
            studentQuery={studentQuery}
            onStudentQueryChange={setStudentQuery}
            students={filteredStudents}
            selectedStudentId={selectedStudent?.id}
            onSelectStudent={(st) => {
              void handleOpenStudentDetail(st);
              if (window.innerWidth < 1024) setIsMobileGuardianOpen(true);
            }}
            onDownloadBoletin={(st) => void downloadStudentBoletin(st)}
            sessions={groupSessions}
            onOpenSessionAttendance={(id) => navigate(`/sessions/${id}/attendance`)}
          />
        </div>

        <div className="hidden lg:block lg:col-span-4">
          <GroupGuardianPanel
            student={selectedStudent}
            profile={studentProfile}
            isLoading={isLoadingStudentProfile}
          />
        </div>
      </div>

      <StudentGuardianSheet
        selectedStudent={isMobileGuardianOpen ? selectedStudent : null}
        studentProfile={studentProfile}
        isLoadingStudentProfile={isLoadingStudentProfile}
        isDownloadingStudent={isDownloadingStudent}
        onDownloadBoletin={(st) => void downloadStudentBoletin(st)}
        onClose={() => setIsMobileGuardianOpen(false)}
      />
    </div>
  );
};
