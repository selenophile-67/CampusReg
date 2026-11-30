import { Student, StudentFormData, ValidationErrors } from '../types/student';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const POSTAL_CODE_REGEX = /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/;
const STUDENT_ID_REGEX = /^[A-Za-z0-9-_]+$/;

function countDigits(value: string): number {
  return value.replace(/\D/g, '').length;
}

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (!/^[+\d\s()-]+$/.test(trimmed)) return false;
  const digits = countDigits(trimmed);
  return digits >= 10 && digits <= 15;
}

export function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  const [year, month, day] = dateStr.split('-').map(Number);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() + 1 === month &&
    parsed.getDate() === day
  );
}

export function generateUniqueStudentId(existingStudents: Student[]): string {
  const year = new Date().getFullYear();
  const existingIds = new Set(existingStudents.map((s) => s.studentId.trim().toUpperCase()));

  let seq = existingStudents.length + 101;
  while (seq < 99999) {
    const candidate = `STU-${year}-${String(seq).padStart(4, '0')}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
    seq += 1;
  }

  return `STU-${year}-${Date.now().toString().slice(-4)}`;
}

export function validateStudentField(
  field: keyof StudentFormData,
  value: string,
  existingStudents: Student[],
  editingId?: string
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'fullName':
      if (!trimmed) return 'Student full name is required.';
      if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
      if (trimmed.length > 100) return 'Full name must be under 100 characters.';
      return undefined;

    case 'studentId': {
      if (!trimmed) return undefined; // Optional on creation; auto-generated if empty
      if (trimmed.length < 3 || trimmed.length > 24) {
        return 'Student ID must be between 3 and 24 characters.';
      }
      if (!STUDENT_ID_REGEX.test(trimmed)) {
        return 'Student ID may only contain letters, numbers, hyphens, or underscores.';
      }
      const duplicate = existingStudents.some(
        (s) => s.id !== editingId && s.studentId.trim().toLowerCase() === trimmed.toLowerCase()
      );
      if (duplicate) {
        return 'This Student ID is already assigned to another student.';
      }
      return undefined;
    }

    case 'dateOfBirth': {
      if (!trimmed) return 'Date of birth is required.';
      if (!isValidDateString(trimmed)) return 'Please enter a valid date of birth.';
      const dob = new Date(`${trimmed}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (dob >= today) return 'Date of birth cannot be in the future.';
      const age = today.getFullYear() - dob.getFullYear();
      if (age < 13 || age > 100) return 'Student age must be between 13 and 100 years.';
      return undefined;
    }

    case 'gender':
      if (!trimmed) return 'Please select a gender.';
      return undefined;

    case 'email':
      if (!trimmed) return 'Email address is required.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. name@domain.edu).';
      return undefined;

    case 'mobileNumber':
      if (!trimmed) return 'Mobile number is required.';
      if (!isValidPhoneNumber(trimmed)) {
        return 'Enter a valid mobile number with 10 to 15 digits.';
      }
      return undefined;

    case 'department':
      if (!trimmed) return 'Course / Department is required.';
      return undefined;

    case 'program':
      if (!trimmed) return 'Degree / Program is required.';
      return undefined;

    case 'semester':
      if (!trimmed) return 'Current semester / year is required.';
      return undefined;

    case 'admissionDate': {
      if (!trimmed) return 'Admission date is required.';
      if (!isValidDateString(trimmed)) return 'Please enter a valid admission date.';
      return undefined;
    }

    case 'academicSession':
      if (!trimmed) return 'Academic session is required.';
      return undefined;

    case 'status':
      if (!trimmed) return 'Student status is required.';
      return undefined;

    case 'country':
      if (!trimmed) return 'Country is required.';
      return undefined;

    case 'state':
      if (!trimmed) return 'State / Province is required.';
      return undefined;

    case 'city':
      if (!trimmed) return 'City is required.';
      return undefined;

    case 'fullAddress':
      if (!trimmed) return 'Full residential address is required.';
      if (trimmed.length < 5) return 'Please enter a complete street address.';
      return undefined;

    case 'postalCode':
      if (!trimmed) return 'Postal code is required.';
      if (!POSTAL_CODE_REGEX.test(trimmed)) {
        return 'Enter a valid postal code (3 to 10 letters/digits).';
      }
      return undefined;

    case 'guardianName':
      if (trimmed && trimmed.length < 2) {
        return 'Guardian name must be at least 2 characters.';
      }
      return undefined;

    case 'guardianContact':
      if (trimmed && !isValidPhoneNumber(trimmed)) {
        return 'Guardian contact must contain 10 to 15 valid digits.';
      }
      return undefined;

    case 'emergencyContact':
      if (trimmed && !isValidPhoneNumber(trimmed)) {
        return 'Emergency contact must contain 10 to 15 valid digits.';
      }
      return undefined;

    default:
      return undefined;
  }
}

export function validateStudentForm(
  data: StudentFormData,
  existingStudents: Student[],
  editingId?: string
): ValidationErrors {
  const errors: ValidationErrors = {};
  const fields = Object.keys(data) as Array<keyof StudentFormData>;

  for (const field of fields) {
    if (field === 'profilePhoto') continue;
    const error = validateStudentField(field, data[field] ?? '', existingStudents, editingId);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
