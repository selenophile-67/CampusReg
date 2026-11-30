import { DEMO_STUDENTS } from '../data/demoStudents';
import { Student } from '../types/student';

const STUDENTS_STORAGE_KEY = 'campusreg_students_v1';
const THEME_STORAGE_KEY = 'campusreg_theme_v1';

function isValidStudentRecord(item: unknown): item is Student {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.studentId === 'string' &&
    typeof candidate.fullName === 'string' &&
    typeof candidate.email === 'string' &&
    typeof candidate.department === 'string' &&
    typeof candidate.status === 'string'
  );
}

export function loadStudents(): { students: Student[]; recoveredFromError: boolean } {
  try {
    const raw = localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(DEMO_STUDENTS));
      return { students: DEMO_STUDENTS, recoveredFromError: false };
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('Stored student data is not an array.');
    }

    const validRecords = parsed.filter(isValidStudentRecord);
    if (parsed.length > 0 && validRecords.length === 0) {
      throw new Error('All stored student records failed validation.');
    }

    return { students: validRecords, recoveredFromError: false };
  } catch {
    try {
      localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(DEMO_STUDENTS));
    } catch {
      // Ignore storage quota errors during recovery
    }
    return { students: DEMO_STUDENTS, recoveredFromError: true };
  }
}

export function saveStudents(students: Student[]): boolean {
  try {
    localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
    return true;
  } catch {
    return false;
  }
}

export type ThemeMode = 'light' | 'dark';

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback to light mode
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage error
  }
}
