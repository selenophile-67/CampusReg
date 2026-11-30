import { StudentForm } from '../components/StudentForm';
import { Student, StudentFormData } from '../types/student';

interface RegisterStudentPageProps {
  existingStudents: Student[];
  editingStudent: Student | null;
  onSubmit: (data: StudentFormData) => boolean;
  onCancel?: () => void;
}

export function RegisterStudentPage({
  existingStudents,
  editingStudent,
  onSubmit,
  onCancel,
}: RegisterStudentPageProps) {
  return (
    <div className="mx-auto max-w-5xl">
      <StudentForm
        existingStudents={existingStudents}
        editingStudent={editingStudent}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    </div>
  );
}
