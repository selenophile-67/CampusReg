import { Student } from '../types/student';

function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, ' ');
  if (/[",]/.test(normalized)) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }
  return normalized;
}

export function exportStudentsToCSV(students: Student[]): string {
  const headers = [
    'Student ID',
    'Full Name',
    'Date of Birth',
    'Gender',
    'Email Address',
    'Mobile Number',
    'Department',
    'Degree / Program',
    'Semester',
    'Admission Date',
    'Academic Session',
    'Status',
    'Country',
    'State',
    'City',
    'Full Address',
    'Postal Code',
    'Guardian Name',
    'Guardian Contact',
    'Emergency Contact',
  ];

  const rows = students.map((student) =>
    [
      student.studentId,
      student.fullName,
      student.dateOfBirth,
      student.gender,
      student.email,
      student.mobileNumber,
      student.department,
      student.program,
      student.semester,
      student.admissionDate,
      student.academicSession,
      student.status,
      student.country,
      student.state,
      student.city,
      student.fullAddress,
      student.postalCode,
      student.guardianName,
      student.guardianContact,
      student.emergencyContact,
    ]
      .map((cell) => escapeCsvCell(cell ?? ''))
      .join(',')
  );

  const csvContent = [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `campusreg_students_${dateStamp}.csv`;

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return filename;
}
