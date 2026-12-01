# CampusReg — Student Registration & Management System

A responsive administrative dashboard for registering students, managing academic and guardian records, filtering student directories, exporting data to CSV, and visualizing enrollment analytics.

## Features

- **Dashboard Overview**: Live statistics for total students, active enrollments, recent 30-day registrations, and gender breakdown, paired with Recharts visualizations (students by department, monthly registration trend, and gender distribution) and a recent registrations feed.
- **Complete CRUD Operations**:
  - **Register**: Structured 4-section registration form (Personal, Academic, Address, Guardian/Emergency) with optional profile photo upload and automatic unique Student ID generation.
  - **Read**: Structured desktop table (`10` columns) and responsive mobile card layout, plus a full Student Profile modal.
  - **Update**: Prepopulated edit workflow accessible from the records table, mobile cards, or student profile view.
  - **Delete**: Confirmation modal prior to deletion with automatic dashboard recalculation.
- **Client-Side Validation**: Dynamic field-level validation for required fields, email format, 10–15 digit phone numbers, valid date of birth, postal code format, and unique Student IDs.
- **Search, Filtering, Sorting & Pagination**: Real-time search across name, Student ID, email, and department, combined with filters for department, gender, semester, academic session, and status, plus multi-criteria sorting and pagination.
- **LocalStorage Persistence**: Automatically persists student records and light/dark theme preferences in browser `localStorage`, seeds realistic initial demo data for first-time visitors, and recovers gracefully from corrupted data.
- **CSV Export**: Exports the active filtered and sorted student records to a cleanly formatted `.csv` file.
- **Light & Dark Theme**: Persistent theme toggle with full contrast compliance across tables, forms, modals, and charts.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Charts**: Recharts
- **Notifications**: Sonner

## Project Structure

```text
src/
├── components/
│   ├── ConfirmationModal.tsx
│   ├── DashboardCharts.tsx
│   ├── FilterPanel.tsx
│   ├── Navbar.tsx
│   ├── Pagination.tsx
│   ├── SearchBar.tsx
│   ├── Sidebar.tsx
│   ├── StatCard.tsx
│   ├── StatusIndicator.tsx
│   ├── StudentAvatar.tsx
│   ├── StudentCard.tsx
│   ├── StudentForm.tsx
│   ├── StudentProfile.tsx
│   └── StudentTable.tsx
├── data/
│   └── demoStudents.ts
├── hooks/
│   └── useStudents.ts
├── pages/
│   ├── Dashboard.tsx
│   ├── RegisterStudent.tsx
│   └── Students.tsx
├── types/
│   └── student.ts
├── utils/
│   ├── exportCSV.ts
│   ├── storage.ts
│   └── validation.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

---

## 📖 Acknowledgements

- [Google AI Studio](https://aistudio.google.com/apps) – AI-powered development platform used during project development.
- The open-source developer community for the tools and libraries used in this project.

---

## 👩‍💻 Author

**Oishee Biswas**

GitHub: [@selenophile-67](https://github.com/selenophile-67)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Made with ❤️ and a passion for building cinematic web experiences.**
