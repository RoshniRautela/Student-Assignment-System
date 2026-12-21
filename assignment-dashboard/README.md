# Assignment & Review Dashboard

A responsive dashboard for a student-assignment system with two roles: **Student** and **Admin (Professor)**. Built for the Joineazy Frontend Intern assignment (Task 1).

- **Live demo:** <YOUR_VERCEL_OR_NETLIFY_URL>
- **Demo video:** <YOUR_LOOM_OR_DRIVE_URL>

**Stack:** React, Tailwind CSS, Vite. No backend; data lives in `localStorage`.

---

## Features

### Login and roles
- Mock login screen with seeded users (2 admins, 5 students). No real authentication.
- Each user sees only their own data. Students see only assignments assigned to them; admins see only assignments they created.

### Student view
- List of assignments with title, description, due date, status and a Drive link.
- Two-step submission: "Yes, I have submitted" opens a final confirmation dialog; only confirming changes the status to Submitted.
- Overall progress indicator (for example "3 of 5 submitted") with a progress bar.
- Search by title, filter by status (all, not submitted, submitted, overdue) and sort by due date.
- Overdue assignments are highlighted.

### Admin view
- Create, edit and delete assignments, including a Drive link.
- Assign to all students or to selected students.
- Per-assignment table showing every assigned student's status, plus a progress bar for class completion.

### General
- Fully responsive (mobile and desktop).
- Data persists across page refreshes via `localStorage`.
- Loading (skeletons), empty and error states.
- Dark mode with a persisted toggle.
- Accessibility: labelled form controls, semantic headings and tables, keyboard-operable dialogs (Escape to close), ARIA roles on the dialog and progress bar, visible focus rings.

---

## Setup

Requires Node.js 18 or later.

```bash
git clone <YOUR_REPO_URL>
cd assignment-dashboard
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

### Demo users

| Role    | Name         |
|---------|--------------|
| Admin   | Prof. Sharma |
| Admin   | Prof. Verma  |
| Student | Aarav Singh  |
| Student | Diya Gupta   |
| Student | Kabir Khan   |
| Student | Meera Nair   |
| Student | Rohan Das    |

To reset to the original seed data, clear the site's `localStorage` in your browser's developer tools (or use "Reset demo data" on the error screen).

---

## Folder structure

```
src/
  components/
    common/      Header, ProgressBar, StatusBadge, ConfirmModal,
                 ThemeToggle, ErrorBoundary
    student/     AssignmentCard, AssignmentFilters
    admin/       AssignmentForm, AdminAssignmentCard
  context/       AuthContext, AssignmentContext
  hooks/         useLocalStorage, useTheme
  data/          seed.js (users, assignments, submissions)
  pages/         Login, StudentDashboard, AdminDashboard
  utils/         assignments.js (date and assignment helpers),
                 storage.js (storage availability and reset)
  App.jsx        Chooses the page from the current user's role
  main.jsx       Providers and error boundary
```

---

## Component architecture

```
ErrorBoundary
└── AuthProvider                (current user)
    └── AssignmentProvider      (assignments, submissions, selectors, actions)
        └── App                 (role-based page selection)
            ├── Login
            ├── StudentDashboard
            │   ├── Header
            │   ├── ProgressBar
            │   ├── AssignmentFilters
            │   └── AssignmentCard
            │       ├── StatusBadge
            │       └── ConfirmModal   (final submission confirmation)
            └── AdminDashboard
                ├── Header
                ├── AdminAssignmentCard
                │   ├── ProgressBar    (class completion)
                │   ├── StatusBadge    (per-student status)
                │   └── ConfirmModal   (delete confirmation)
                └── AssignmentForm     (create and edit)
```

**Pages** own layout, loading state and the choice of which data to show. **Components** are presentational and receive data and callbacks through props, which is why `ProgressBar`, `StatusBadge` and `ConfirmModal` are reused across both roles. **Contexts** own shared state and expose actions and selectors; pages never touch `localStorage` directly.

### Data model

```js
users:       { id, name, role }                       // role: 'admin' | 'student'
assignments: { id, title, description, dueDate,       // dueDate: 'YYYY-MM-DD'
               driveLink, createdBy,                  // createdBy: admin id
               assignedTo }                           // 'all' | [studentId, ...]
submissions: { assignmentId, studentId, status, submittedAt }
```

---

## Key design decisions

1. **Submissions are stored separately from assignments.** A student's status and the admin's class completion rate are both derived from the same list, so the two views cannot disagree. Absence of a submission record means "not submitted".
2. **Data isolation happens in selectors, not in the UI.** `getStudentAssignments(studentId)` and `getAdminAssignments(adminId)` filter the data, so a component can only ever receive what that user is allowed to see.
3. **`assignedTo` is either `'all'` or an array of student ids.** Using `'all'` (instead of copying every id) means students added later are included automatically, and the "assign to all" case is easy to read.
4. **Deleting an assignment also deletes its submissions**, so no orphaned records remain in storage.
5. **`markSubmitted` is idempotent.** A double click cannot create duplicate records.
6. **Two-step confirmation uses one reusable `ConfirmModal`.** The same component handles the student's final submission confirmation and the admin's delete confirmation. Cancel and Escape leave state unchanged.
7. **Conditional rendering instead of a router.** There are only two role-based screens and no deep links needed, so `App` picks the page from the current user's role. This keeps the app simpler; React Router would be the next step if more routes were added.
8. **Context API plus a small `useLocalStorage` hook** rather than a state library. The state is small and shared by few components, so Context is enough. The hook falls back to seed data if stored JSON is missing or corrupted.
9. **Pure helpers in `utils/`.** Date formatting, overdue checks and "who is this assigned to" logic are plain functions, which keeps components short and makes them easy to unit test.
10. **Dates are stored as `YYYY-MM-DD` strings.** They sort correctly with plain string comparison and avoid timezone surprises. An assignment counts as overdue only after the end of its due day.
11. **Three layers of error handling:** the storage hook catches read and write failures, `App` shows a banner when browser storage is unavailable, and an error boundary shows a recovery screen (reload or reset data) for unexpected render errors.
12. **Simulated loading.** Dashboards show skeleton placeholders for a short delay to demonstrate the loading state, since there is no real network request.

---

## Limitations and possible next steps

- Authentication is a mock role switcher, as the brief specifies. Anyone can pick any user.
- Data is per browser, because `localStorage` is not shared across devices. A real backend (for example Node, Express and MongoDB) would replace the `AssignmentContext` actions with API calls without changing the components.
- Submission is self-reported by the student ("I have submitted"); the app does not verify the Drive upload.
- Not implemented: automated tests and TypeScript. Pure helpers in `utils/` were kept separate so that tests can be added easily.