export const users = [
  { id: 'a1', name: 'Prof. Sharma', role: 'admin' },
  { id: 'a2', name: 'Prof. Verma', role: 'admin' },
  { id: 's1', name: 'Aarav Singh', role: 'student' },
  { id: 's2', name: 'Diya Gupta', role: 'student' },
  { id: 's3', name: 'Kabir Khan', role: 'student' },
  { id: 's4', name: 'Meera Nair', role: 'student' },
  { id: 's5', name: 'Rohan Das', role: 'student' },
]

export const assignments = [
  {
    id: 'as1',
    title: 'React Component Library',
    description: 'Build a small reusable component library with Storybook.',
    dueDate: '2026-12-28',
    driveLink: 'https://drive.google.com/drive/folders/example1',
    createdBy: 'a1',
    assignedTo: 'all',
  },
  {
    id: 'as2',
    title: 'REST API Design Report',
    description: 'Write a 3-page report comparing REST and GraphQL.',
    dueDate: '2026-12-15',
    driveLink: 'https://drive.google.com/drive/folders/example2',
    createdBy: 'a1',
    assignedTo: ['s1', 's2', 's3'],
  },
  {
    id: 'as3',
    title: 'Database Normalization Worksheet',
    description: 'Normalize the given schema up to 3NF.',
    dueDate: '2027-01-05',
    driveLink: 'https://drive.google.com/drive/folders/example3',
    createdBy: 'a2',
    assignedTo: 'all',
  },
]

export const submissions = [
  { assignmentId: 'as2', studentId: 's1', status: 'submitted', submittedAt: '2026-12-14T10:00:00Z' },
]