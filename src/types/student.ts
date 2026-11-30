export type Gender = 'Male' | 'Female' | 'Other';

export type StudentStatus = 'Active' | 'Inactive' | 'Graduated';

export interface Student {
  id: string;
  studentId: string;
  fullName: string;
  dateOfBirth: string;
  gender: Gender;
  email: string;
  mobileNumber: string;
  profilePhoto: string;
  department: string;
  program: string;
  semester: string;
  admissionDate: string;
  academicSession: string;
  status: StudentStatus;
  country: string;
  state: string;
  city: string;
  fullAddress: string;
  postalCode: string;
  guardianName: string;
  guardianContact: string;
  emergencyContact: string;
  createdAt: string;
  updatedAt: string;
}

export type StudentFormData = Omit<Student, 'id' | 'createdAt' | 'updatedAt'>;

export type ValidationErrors = Partial<Record<keyof StudentFormData, string>>;

export interface StudentFilters {
  search: string;
  department: string;
  gender: string;
  semester: string;
  academicSession: string;
  status: string;
  sortBy: 'newest' | 'oldest' | 'nameAsc' | 'nameDesc' | 'idAsc';
}

export type AppView = 'dashboard' | 'students' | 'register';
