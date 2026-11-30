import { useEffect, useState } from 'react';
import { Toaster, toast } from 'sonner';
import { ConfirmationModal } from './components/ConfirmationModal';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { StudentProfile } from './components/StudentProfile';
import { useStudents } from './hooks/useStudents';
import { Dashboard } from './pages/Dashboard';
import { RegisterStudentPage } from './pages/RegisterStudent';
import { StudentsPage } from './pages/Students';
import { AppView, Student, StudentFormData } from './types/student';
import { loadTheme, saveTheme, ThemeMode } from './utils/storage';

export default function App() {
  const {
    students,
    recoveredFromError,
    statistics,
    addStudent,
    updateStudent,
    deleteStudent,
    restoreDemoStudents,
  } = useStudents();

  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());

  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [deletingStudent, setDeletingStudent] = useState<Student | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (recoveredFromError) {
      toast.info('Corrupted local records were detected and restored to sample data.');
    }
  }, [recoveredFromError]);

  const handleNavigate = (view: AppView) => {
    if (view === 'register') {
      setEditingStudent(null);
    } else if (activeView === 'register') {
      setEditingStudent(null);
    }
    setActiveView(view);
  };

  const handleStartEdit = (student: Student) => {
    setViewingStudent(null);
    setEditingStudent(student);
    setActiveView('register');
  };

  const handleFormSubmit = (formData: StudentFormData): boolean => {
    if (editingStudent) {
      const result = updateStudent(editingStudent.id, formData);
      if (!result.ok) {
        toast.error(result.error ?? 'Failed to update student record.');
        return false;
      }
      toast.success(`Updated record for ${result.student?.fullName}.`);
      setEditingStudent(null);
      setActiveView('students');
      return true;
    }

    const result = addStudent(formData);
    if (!result.ok) {
      toast.error(result.error ?? 'Failed to register student.');
      return false;
    }
    toast.success(
      `Registered ${result.student?.fullName} (${result.student?.studentId}).`
    );
    setActiveView('students');
    return true;
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
    setActiveView('students');
  };

  const handleRequestDelete = (student: Student) => {
    setDeletingStudent(student);
  };

  const handleConfirmDelete = () => {
    if (!deletingStudent) return;
    const result = deleteStudent(deletingStudent.id);
    if (result.ok) {
      toast.success(`Deleted record for ${deletingStudent.fullName}.`);
      if (viewingStudent?.id === deletingStudent.id) {
        setViewingStudent(null);
      }
      if (editingStudent?.id === deletingStudent.id) {
        setEditingStudent(null);
        setActiveView('students');
      }
    } else {
      toast.error('Failed to delete student record.');
    }
    setDeletingStudent(null);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Toaster theme={theme} position="top-right" richColors />

      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        studentCount={students.length}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <Navbar
          activeView={activeView}
          isEditing={Boolean(editingStudent)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigate={handleNavigate}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-[1400px]">
            {activeView === 'dashboard' && (
              <Dashboard
                students={students}
                statistics={statistics}
                theme={theme}
                onNavigate={handleNavigate}
                onViewStudent={setViewingStudent}
              />
            )}

            {activeView === 'students' && (
              <StudentsPage
                students={students}
                onView={setViewingStudent}
                onEdit={handleStartEdit}
                onDelete={handleRequestDelete}
                onNavigate={handleNavigate}
                onRestoreDemo={restoreDemoStudents}
              />
            )}

            {activeView === 'register' && (
              <RegisterStudentPage
                existingStudents={students}
                editingStudent={editingStudent}
                onSubmit={handleFormSubmit}
                onCancel={editingStudent ? handleCancelEdit : undefined}
              />
            )}
          </div>
        </main>
      </div>

      <StudentProfile
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={handleStartEdit}
        onDelete={handleRequestDelete}
      />

      <ConfirmationModal
        isOpen={Boolean(deletingStudent)}
        title="Delete Student Record"
        description={
          deletingStudent
            ? `Are you sure you want to permanently remove ${deletingStudent.fullName} (${deletingStudent.studentId})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Record"
        cancelLabel="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingStudent(null)}
      />
    </div>
  );
}
