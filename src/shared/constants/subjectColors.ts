export interface SubjectColorStyle {
  bg: string;
  bar: string;
  title: string;
}

const SUBJECT_PALETTE: readonly SubjectColorStyle[] = [
  {
    bg: 'bg-primary-soft',
    bar: 'bg-primary-hover',
    title: 'text-primary-hover',
  },
  {
    bg: 'bg-subject-green-soft',
    bar: 'bg-subject-green',
    title: 'text-subject-green',
  },
  {
    bg: 'bg-purple-soft',
    bar: 'bg-purple',
    title: 'text-purple',
  },
  {
    bg: 'bg-subject-amber-soft',
    bar: 'bg-subject-amber',
    title: 'text-subject-amber',
  },
];

export function getSubjectColorStyle(key: string): SubjectColorStyle {
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return SUBJECT_PALETTE[hash % SUBJECT_PALETTE.length];
}
