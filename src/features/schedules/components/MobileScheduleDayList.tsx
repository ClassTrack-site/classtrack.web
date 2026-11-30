import React from 'react';
import { Trash2 } from 'lucide-react';
import { getSubjectColorStyle } from '@/shared/constants/subjectColors';
import type { ScheduleItem } from '../interfaces/schedules.types';

interface MobileScheduleDayListProps {
  schedules: ScheduleItem[];
  weekDays: Array<{ dayOfWeek: number; shortLabel: string }>;
  dayNumber: number;
  onSelectDay: (day: number) => void;
  isSchoolAdmin: boolean;
  onDeleteSchedule: (schedule: ScheduleItem) => void;
}

export const MobileScheduleDayList: React.FC<MobileScheduleDayListProps> = ({
  schedules,
  weekDays,
  dayNumber,
  onSelectDay,
  isSchoolAdmin,
  onDeleteSchedule,
}) => {
  return (
    <>
      <div className="grid grid-cols-5 gap-2 lg:hidden">
        {weekDays.map((day) => {
          const active = day.dayOfWeek === dayNumber;
          return (
            <button
              key={day.dayOfWeek}
              type="button"
              onClick={() => onSelectDay(day.dayOfWeek)}
              className={`h-[44px] rounded-[10px] text-[12px] font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-primary-soft text-primary-hover'
                  : 'bg-surface-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              {day.shortLabel}
            </button>
          );
        })}
      </div>

      <div className="space-y-3 lg:hidden">
        {schedules.length === 0 ? (
          <div className="py-8 text-center text-[13px] text-text-secondary">
            Sin franjas programadas para este día.
          </div>
        ) : (
          schedules.map((slot) => {
            const palette = getSubjectColorStyle(slot.subjectName);
            return (
              <div
                key={slot.id}
                className={`relative rounded-[12px] p-4 pl-5 ${palette.bg} flex items-center justify-between gap-3`}
              >
                <span className={`absolute left-0 top-3 bottom-3 w-[3px] rounded ${palette.bar}`} />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-text-secondary tabular-nums">
                    {slot.startTime.slice(0, 5)}–{slot.endTime.slice(0, 5)} · {slot.groupName}
                  </p>
                  <p className={`text-[14px] font-semibold mt-0.5 truncate ${palette.title}`}>
                    {slot.subjectName}
                  </p>
                  <p className="text-[11px] text-text-body truncate mt-0.5">
                    {slot.teacherFirstName} {slot.teacherLastName} · {slot.classroomName}
                  </p>
                </div>
                {isSchoolAdmin && (
                  <button
                    type="button"
                    aria-label={`Desactivar franja horaria de ${slot.subjectName}`}
                    onClick={() => onDeleteSchedule(slot)}
                    className="h-8 w-8 rounded-[8px] hover:bg-surface text-danger flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </>
  );
};
