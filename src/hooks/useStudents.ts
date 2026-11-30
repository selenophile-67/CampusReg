import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEMO_STUDENTS } from '../data/demoStudents';
import { Student, StudentFormData } from '../types/student';
import { loadStudents, saveStudents } from '../utils/storage';
import { generateUniqueStudentId } from '../utils/validation';

export interface StudentStatistics {
  total: number;
  active: number;
  activeRate: number;
  recent: number;
  male: number;
  female: number;
  other: number;
  departmentCount: number;
}

export function useStudents() {
  const [{ students, recoveredFromError }, setInitialState] = useState(() => loadStudents());

  useEffect(() => {
    saveStudents(students);
  }, [students]);

  const setStudents = useCallback((updater: Student[] | ((prev: Student[]) => Student[])) => {
    setInitialState((prev) => ({
      recoveredFromError: false,
      students: typeof updater === 'function' ? updater(prev.students) : updater,
    }));
  }, []);

  const addStudent = useCallback(
    (formData: StudentFormData): { ok: boolean; student?: Student; error?: string } => {
      const finalStudentId = formData.studentId.trim() || generateUniqueStudentId(students);

      const isDuplicate = students.some(
        (s) => s.studentId.trim().toLowerCase() === finalStudentId.toLowerCase()
      );
      if (isDuplicate) {
        return { ok: false, error: `Student ID "${finalStudentId}" already exists.` };
      }

      const now = new Date().toISOString();
      const newStudent: Student = {
        ...formData,
        id:
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `std-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        studentId: finalStudentId,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        mobileNumber: formData.mobileNumber.trim(),
        country: formData.country.trim(),
        state: formData.state.trim(),
        city: formData.city.trim(),
        fullAddress: formData.fullAddress.trim(),
        postalCode: formData.postalCode.trim(),
        guardianName: formData.guardianName.trim(),
        guardianContact: formData.guardianContact.trim(),
        emergencyContact: formData.emergencyContact.trim(),
        createdAt: now,
        updatedAt: now,
      };

      const nextList = [newStudent, ...students];
      const saved = saveStudents(nextList);
      if (!saved) {
        return {
          ok: false,
          error: 'Could not save to browser storage. Try removing or using a smaller photo.',
        };
      }

      setStudents(nextList);
      return { ok: true, student: newStudent };
    },
    [setStudents, students]
  );

  const updateStudent = useCallback(
    (id: string, formData: StudentFormData): { ok: boolean; student?: Student; error?: string } => {
      const existing = students.find((s) => s.id === id);
      if (!existing) {
        return { ok: false, error: 'Student record not found.' };
      }

      const finalStudentId = formData.studentId.trim() || existing.studentId;
      const isDuplicate = students.some(
        (s) => s.id !== id && s.studentId.trim().toLowerCase() === finalStudentId.toLowerCase()
      );
      if (isDuplicate) {
        return { ok: false, error: `Student ID "${finalStudentId}" is already in use.` };
      }

      const updatedStudent: Student = {
        ...existing,
        ...formData,
        studentId: finalStudentId,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        mobileNumber: formData.mobileNumber.trim(),
        country: formData.country.trim(),
        state: formData.state.trim(),
        city: formData.city.trim(),
        fullAddress: formData.fullAddress.trim(),
        postalCode: formData.postalCode.trim(),
        guardianName: formData.guardianName.trim(),
        guardianContact: formData.guardianContact.trim(),
        emergencyContact: formData.emergencyContact.trim(),
        updatedAt: new Date().toISOString(),
      };

      const nextList = students.map((s) => (s.id === id ? updatedStudent : s));
      const saved = saveStudents(nextList);
      if (!saved) {
        return {
          ok: false,
          error: 'Could not persist changes to browser storage. Photo size may exceed quota.',
        };
      }

      setStudents(nextList);
      return { ok: true, student: updatedStudent };
    },
    [setStudents, students]
  );

  const deleteStudent = useCallback(
    (id: string): { ok: boolean; deleted?: Student } => {
      const target = students.find((s) => s.id === id);
      if (!target) return { ok: false };
      const nextList = students.filter((s) => s.id !== id);
      saveStudents(nextList);
      setStudents(nextList);
      return { ok: true, deleted: target };
    },
    [setStudents, students]
  );

  const restoreDemoStudents = useCallback(() => {
    saveStudents(DEMO_STUDENTS);
    setStudents(DEMO_STUDENTS);
  }, [setStudents]);

  const statistics: StudentStatistics = useMemo(() => {
    const total = students.length;
    const active = students.filter((s) => s.status === 'Active').length;
    const male = students.filter((s) => s.gender === 'Male').length;
    const female = students.filter((s) => s.gender === 'Female').length;
    const other = students.filter((s) => s.gender === 'Other').length;

    const now = Date.now();
    const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
    const recent = students.filter((s) => {
      const refDate = s.admissionDate ? new Date(`${s.admissionDate}T00:00:00`).getTime() : NaN;
      const createdTime = new Date(s.createdAt).getTime();
      const timestamp = Number.isNaN(refDate) ? createdTime : Math.max(refDate, createdTime);
      return !Number.isNaN(timestamp) && now - timestamp <= thirtyDaysMs;
    }).length;

    const departmentCount = new Set(students.map((s) => s.department)).size;
    const activeRate = total > 0 ? Math.round((active / total) * 100) : 0;

    return {
      total,
      active,
      activeRate,
      recent,
      male,
      female,
      other,
      departmentCount,
    };
  }, [students]);

  return {
    students,
    recoveredFromError,
    statistics,
    addStudent,
    updateStudent,
    deleteStudent,
    restoreDemoStudents,
  };
}
