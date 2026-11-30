import { ImagePlus, RefreshCw, RotateCcw, Save, Trash2, UserPlus } from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  ACADEMIC_SESSIONS,
  DEPARTMENTS,
  GENDERS,
  PROGRAMS,
  SEMESTERS,
  STUDENT_STATUSES,
} from '../data/demoStudents';
import { Student, StudentFormData, ValidationErrors } from '../types/student';
import {
  generateUniqueStudentId,
  validateStudentField,
  validateStudentForm,
} from '../utils/validation';
import { StudentAvatar } from './StudentAvatar';

interface StudentFormProps {
  existingStudents: Student[];
  editingStudent: Student | null;
  onSubmit: (data: StudentFormData) => boolean;
  onCancel?: () => void;
}

function getEmptyFormData(): StudentFormData {
  const today = new Date().toISOString().slice(0, 10);
  return {
    studentId: '',
    fullName: '',
    dateOfBirth: '',
    gender: 'Male',
    email: '',
    mobileNumber: '',
    profilePhoto: '',
    department: '',
    program: '',
    semester: '',
    admissionDate: today,
    academicSession: '2026-2027',
    status: 'Active',
    country: '',
    state: '',
    city: '',
    fullAddress: '',
    postalCode: '',
    guardianName: '',
    guardianContact: '',
    emergencyContact: '',
  };
}

function studentToFormData(student: Student): StudentFormData {
  return {
    studentId: student.studentId,
    fullName: student.fullName,
    dateOfBirth: student.dateOfBirth,
    gender: student.gender,
    email: student.email,
    mobileNumber: student.mobileNumber,
    profilePhoto: student.profilePhoto,
    department: student.department,
    program: student.program,
    semester: student.semester,
    admissionDate: student.admissionDate,
    academicSession: student.academicSession,
    status: student.status,
    country: student.country,
    state: student.state,
    city: student.city,
    fullAddress: student.fullAddress,
    postalCode: student.postalCode,
    guardianName: student.guardianName,
    guardianContact: student.guardianContact,
    emergencyContact: student.emergencyContact,
  };
}

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxSize = 256;
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function StudentForm({
  existingStudents,
  editingStudent,
  onSubmit,
  onCancel,
}: StudentFormProps) {
  const isEditing = Boolean(editingStudent);
  const [formData, setFormData] = useState<StudentFormData>(() =>
    editingStudent ? studentToFormData(editingStudent) : getEmptyFormData()
  );
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof StudentFormData, boolean>>>({});

  useEffect(() => {
    setFormData(editingStudent ? studentToFormData(editingStudent) : getEmptyFormData());
    setErrors({});
    setTouched({});
  }, [editingStudent]);

  const handleFieldChange = (field: keyof StudentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field] || touched[field]) {
      const nextError = validateStudentField(
        field,
        value,
        existingStudents,
        editingStudent?.id
      );
      setErrors((prev) => {
        const copy = { ...prev };
        if (nextError) {
          copy[field] = nextError;
        } else {
          delete copy[field];
        }
        return copy;
      });
    }
  };

  const handleBlur = (field: keyof StudentFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateStudentField(
      field,
      formData[field] ?? '',
      existingStudents,
      editingStudent?.id
    );
    setErrors((prev) => {
      const copy = { ...prev };
      if (fieldError) {
        copy[field] = fieldError;
      } else {
        delete copy[field];
      }
      return copy;
    });
  };

  const handleGenerateId = () => {
    const generated = generateUniqueStudentId(existingStudents);
    handleFieldChange('studentId', generated);
  };

  const handlePhotoUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload a valid image file (PNG, JPG, or WEBP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Profile photo must be smaller than 5 MB.');
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setFormData((prev) => ({ ...prev, profilePhoto: dataUrl }));
    } catch {
      toast.error('Unable to process the selected image.');
    } finally {
      event.target.value = '';
    }
  };

  const handleReset = () => {
    setFormData(editingStudent ? studentToFormData(editingStudent) : getEmptyFormData());
    setErrors({});
    setTouched({});
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementById(`field-${firstErrorField}`);
      element?.focus();
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast.error('Please correct the highlighted fields before submitting.');
      return;
    }

    const succeeded = onSubmit(formData);
    if (succeeded && !isEditing) {
      setFormData(getEmptyFormData());
      setErrors({});
      setTouched({});
    }
  };

  const inputClass = (field: keyof StudentFormData) =>
    `h-10 w-full rounded-lg border px-3 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
        : 'border-slate-200 dark:border-slate-700 focus:border-indigo-600 focus:ring-indigo-600/20'
    }`;

  const renderError = (field: keyof StudentFormData) =>
    errors[field] ? (
      <p id={`error-${field}`} role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
    >
      <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-5">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          {isEditing ? `Update Student: ${editingStudent?.fullName}` : 'New Student Registration'}
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Fields marked with <span className="text-red-600 dark:text-red-400">*</span> are required.
          Leave Student ID blank to automatically generate a unique registration ID.
        </p>
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {/* Section 1: Personal Information */}
        <section className="px-6 py-6">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
            01. Personal Information
          </h3>

          <div className="mb-6 flex flex-wrap items-center gap-4">
            <StudentAvatar
              name={formData.fullName || 'Student'}
              photoUrl={formData.profilePhoto}
              size="lg"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="field-profilePhoto"
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{formData.profilePhoto ? 'Change Photo' : 'Upload Photo'}</span>
                </label>
                <input
                  id="field-profilePhoto"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
                {formData.profilePhoto && (
                  <button
                    type="button"
                    onClick={() => handleFieldChange('profilePhoto', '')}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Optional portrait (JPG, PNG, WEBP). Defaults to an initials avatar.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label
                htmlFor="field-fullName"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Student Full Name <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => handleFieldChange('fullName', e.target.value)}
                onBlur={() => handleBlur('fullName')}
                placeholder="e.g. Aarav Kulkarni"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                className={inputClass('fullName')}
              />
              {renderError('fullName')}
            </div>

            <div>
              <label
                htmlFor="field-studentId"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Student ID / Registration Number
              </label>
              <div className="flex gap-2">
                <input
                  id="field-studentId"
                  type="text"
                  value={formData.studentId}
                  onChange={(e) => handleFieldChange('studentId', e.target.value)}
                  onBlur={() => handleBlur('studentId')}
                  placeholder="Auto-generated if empty"
                  aria-invalid={Boolean(errors.studentId)}
                  aria-describedby={errors.studentId ? 'error-studentId' : undefined}
                  className={`${inputClass('studentId')} font-mono`}
                />
                <button
                  type="button"
                  onClick={handleGenerateId}
                  title="Generate unique Student ID"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Auto</span>
                </button>
              </div>
              {renderError('studentId')}
            </div>

            <div>
              <label
                htmlFor="field-dateOfBirth"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Date of Birth <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
                onBlur={() => handleBlur('dateOfBirth')}
                aria-invalid={Boolean(errors.dateOfBirth)}
                aria-describedby={errors.dateOfBirth ? 'error-dateOfBirth' : undefined}
                className={`${inputClass('dateOfBirth')} font-mono`}
              />
              {renderError('dateOfBirth')}
            </div>

            <div>
              <label
                htmlFor="field-gender"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Gender <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <select
                id="field-gender"
                value={formData.gender}
                onChange={(e) => handleFieldChange('gender', e.target.value)}
                onBlur={() => handleBlur('gender')}
                aria-invalid={Boolean(errors.gender)}
                className={inputClass('gender')}
              >
                {GENDERS.map((gender) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </select>
              {renderError('gender')}
            </div>

            <div>
              <label
                htmlFor="field-email"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Email Address <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-email"
                type="email"
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                placeholder="student@campusreg.edu"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                className={inputClass('email')}
              />
              {renderError('email')}
            </div>

            <div>
              <label
                htmlFor="field-mobileNumber"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Mobile Number <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-mobileNumber"
                type="tel"
                value={formData.mobileNumber}
                onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
                onBlur={() => handleBlur('mobileNumber')}
                placeholder="+91 98204 51120"
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={errors.mobileNumber ? 'error-mobileNumber' : undefined}
                className={`${inputClass('mobileNumber')} font-mono`}
              />
              {renderError('mobileNumber')}
            </div>
          </div>
        </section>

        {/* Section 2: Academic Information */}
        <section className="px-6 py-6">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
            02. Academic Information
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label
                htmlFor="field-department"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Course / Department <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <select
                id="field-department"
                value={formData.department}
                onChange={(e) => handleFieldChange('department', e.target.value)}
                onBlur={() => handleBlur('department')}
                aria-invalid={Boolean(errors.department)}
                className={inputClass('department')}
              >
                <option value="">Select department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {renderError('department')}
            </div>

            <div>
              <label
                htmlFor="field-program"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Degree / Program <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <select
                id="field-program"
                value={formData.program}
                onChange={(e) => handleFieldChange('program', e.target.value)}
                onBlur={() => handleBlur('program')}
                aria-invalid={Boolean(errors.program)}
                className={inputClass('program')}
              >
                <option value="">Select program</option>
                {PROGRAMS.map((prog) => (
                  <option key={prog} value={prog}>
                    {prog}
                  </option>
                ))}
              </select>
              {renderError('program')}
            </div>

            <div>
              <label
                htmlFor="field-semester"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Current Semester / Year <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <select
                id="field-semester"
                value={formData.semester}
                onChange={(e) => handleFieldChange('semester', e.target.value)}
                onBlur={() => handleBlur('semester')}
                aria-invalid={Boolean(errors.semester)}
                className={inputClass('semester')}
              >
                <option value="">Select semester</option>
                {SEMESTERS.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
              {renderError('semester')}
            </div>

            <div>
              <label
                htmlFor="field-admissionDate"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Admission Date <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-admissionDate"
                type="date"
                value={formData.admissionDate}
                onChange={(e) => handleFieldChange('admissionDate', e.target.value)}
                onBlur={() => handleBlur('admissionDate')}
                aria-invalid={Boolean(errors.admissionDate)}
                className={`${inputClass('admissionDate')} font-mono`}
              />
              {renderError('admissionDate')}
            </div>

            <div>
              <label
                htmlFor="field-academicSession"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Academic Session <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <select
                id="field-academicSession"
                value={formData.academicSession}
                onChange={(e) => handleFieldChange('academicSession', e.target.value)}
                onBlur={() => handleBlur('academicSession')}
                aria-invalid={Boolean(errors.academicSession)}
                className={`${inputClass('academicSession')} font-mono`}
              >
                <option value="">Select session</option>
                {ACADEMIC_SESSIONS.map((session) => (
                  <option key={session} value={session}>
                    {session}
                  </option>
                ))}
              </select>
              {renderError('academicSession')}
            </div>

            <div>
              <label
                htmlFor="field-status"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Student Status <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <select
                id="field-status"
                value={formData.status}
                onChange={(e) => handleFieldChange('status', e.target.value)}
                onBlur={() => handleBlur('status')}
                aria-invalid={Boolean(errors.status)}
                className={inputClass('status')}
              >
                {STUDENT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {renderError('status')}
            </div>
          </div>
        </section>

        {/* Section 3: Address Information */}
        <section className="px-6 py-6">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
            03. Address Information
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="field-country"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Country <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-country"
                type="text"
                value={formData.country}
                onChange={(e) => handleFieldChange('country', e.target.value)}
                onBlur={() => handleBlur('country')}
                placeholder="e.g. India"
                aria-invalid={Boolean(errors.country)}
                className={inputClass('country')}
              />
              {renderError('country')}
            </div>

            <div>
              <label
                htmlFor="field-state"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                State / Province <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-state"
                type="text"
                value={formData.state}
                onChange={(e) => handleFieldChange('state', e.target.value)}
                onBlur={() => handleBlur('state')}
                placeholder="e.g. Maharashtra"
                aria-invalid={Boolean(errors.state)}
                className={inputClass('state')}
              />
              {renderError('state')}
            </div>

            <div>
              <label
                htmlFor="field-city"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                City <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-city"
                type="text"
                value={formData.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
                onBlur={() => handleBlur('city')}
                placeholder="e.g. Pune"
                aria-invalid={Boolean(errors.city)}
                className={inputClass('city')}
              />
              {renderError('city')}
            </div>

            <div>
              <label
                htmlFor="field-postalCode"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Postal Code <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-postalCode"
                type="text"
                value={formData.postalCode}
                onChange={(e) => handleFieldChange('postalCode', e.target.value)}
                onBlur={() => handleBlur('postalCode')}
                placeholder="e.g. 411045"
                aria-invalid={Boolean(errors.postalCode)}
                className={`${inputClass('postalCode')} font-mono`}
              />
              {renderError('postalCode')}
            </div>

            <div className="sm:col-span-2 lg:col-span-4">
              <label
                htmlFor="field-fullAddress"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Full Residential Address <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="field-fullAddress"
                type="text"
                value={formData.fullAddress}
                onChange={(e) => handleFieldChange('fullAddress', e.target.value)}
                onBlur={() => handleBlur('fullAddress')}
                placeholder="House / Flat No., Street, Landmark"
                aria-invalid={Boolean(errors.fullAddress)}
                className={inputClass('fullAddress')}
              />
              {renderError('fullAddress')}
            </div>
          </div>
        </section>

        {/* Section 4: Additional / Guardian Information */}
        <section className="px-6 py-6">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
            04. Guardian & Emergency Contact
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="field-guardianName"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Guardian / Parent Name
              </label>
              <input
                id="field-guardianName"
                type="text"
                value={formData.guardianName}
                onChange={(e) => handleFieldChange('guardianName', e.target.value)}
                onBlur={() => handleBlur('guardianName')}
                placeholder="e.g. Rajesh Kulkarni"
                aria-invalid={Boolean(errors.guardianName)}
                className={inputClass('guardianName')}
              />
              {renderError('guardianName')}
            </div>

            <div>
              <label
                htmlFor="field-guardianContact"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Guardian Contact Number
              </label>
              <input
                id="field-guardianContact"
                type="tel"
                value={formData.guardianContact}
                onChange={(e) => handleFieldChange('guardianContact', e.target.value)}
                onBlur={() => handleBlur('guardianContact')}
                placeholder="+91 98204 51100"
                aria-invalid={Boolean(errors.guardianContact)}
                className={`${inputClass('guardianContact')} font-mono`}
              />
              {renderError('guardianContact')}
            </div>

            <div>
              <label
                htmlFor="field-emergencyContact"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Emergency Contact Number
              </label>
              <input
                id="field-emergencyContact"
                type="tel"
                value={formData.emergencyContact}
                onChange={(e) => handleFieldChange('emergencyContact', e.target.value)}
                onBlur={() => handleBlur('emergencyContact')}
                placeholder="+91 98204 51101"
                aria-invalid={Boolean(errors.emergencyContact)}
                className={`${inputClass('emergencyContact')} font-mono`}
              />
              {renderError('emergencyContact')}
            </div>
          </div>
        </section>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 px-6 py-4 rounded-b-xl">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset</span>
        </button>

        <div className="flex items-center gap-3">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex h-10 items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-indigo-600 px-5 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
          >
            {isEditing ? (
              <>
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>Update Student</span>
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Submit Registration</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
