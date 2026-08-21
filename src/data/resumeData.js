// All content sourced directly from Kirthana P's resume.
// Nothing in this file is invented — placeholders are marked explicitly where the resume had no data.

export const profile = {
  name: 'Kirthana P',
  titles: ['Software QA Engineer', 'Automation Testing', 'API Testing Specialist'],
  location: 'Virudhunagar, Tamil Nadu',
  email: 'kirthisivam2504@gmail.com',
  phone: '+91-9791671664',
  linkedin: 'https://linkedin.com/in/kirthana-p',
  linkedinLabel: 'linkedin.com/in/kirthana-p',
  github: null, // not provided on resume
  photo: '/profile.jpg',
  summary:
    'Software Quality Assurance aspirant with hands-on experience in manual testing, automation testing, and API testing. Skilled in identifying defects, validating functionality, and ensuring software quality using standard QA tools and practices.',
  objective:
    'To contribute as a detail-oriented QA professional who ensures every release meets the highest standard of reliability — combining manual precision with automation efficiency to catch defects before users ever do.',
}

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Mepco Schlenk Engineering College, Anna University – Sivakasi',
    duration: '2024 – 2026',
    cgpa: 'CGPA: 7.8',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Kaliswari College, Madurai Kamaraj University – Sivakasi',
    duration: '2020 – 2023',
    cgpa: 'CGPA: 7.5',
  },
]

export const experience = [
  {
    role: 'Intern',
    company: 'Zoro Tech',
    duration: '2026',
    points: ['During this internship, I learned both manual testing and automation testing.'],
  },
  {
    role: 'Trainee',
    company: 'ERP Cloud Training (Online)',
    duration: 'May 2023 – Sep 2023',
    points: ['Managed LMS content and assisted training operations.'],
  },
]

export const projects = [
  {
    title: 'Workflow Tracker',
    subtitle: 'Task and Project Management System',
    description:
      'Implemented features for task assignment, progress monitoring, and project organization. Designed responsive user interfaces and integrated backend services for efficient data management.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: null,
    demo: null,
  },
  {
    title: 'Event Booking and Management System',
    subtitle: 'Booking & User Management Platform',
    description:
      'Implemented event creation, booking, and user management functionalities. Designed and integrated RESTful APIs with the frontend and backend, and managed database operations to ensure seamless data flow across the application.',
    tech: ['REST API', 'Database', 'Backend Integration'],
    github: null,
    demo: null,
  },
]

export const skills = {
  Programming: ['Python', 'Java'],
  'Web Technologies': ['HTML', 'CSS', 'JavaScript'],
  Testing: ['Manual Testing', 'Automation Testing', 'API Testing'],
  Tools: ['Selenium', 'Postman', 'Thunder Client', 'VS Code'],
}

export const certifications = [
  { name: 'Automation Testing with Python', issuer: 'GUVI', year: '2026' },
  { name: 'Big Data Workshop', issuer: null, year: '2024' },
  { name: 'HackerRank Java', issuer: 'Score: 933', year: '2024' },
  { name: 'NPTEL Java Certification', issuer: null, year: '2023' },
]

// Resume did not list a dedicated "Achievements" section —
// certifications double as the achievements shown on the site.
export const achievements = [
  { label: 'HackerRank Java Score', value: '933' },
  { label: 'Certifications Earned', value: '4' },
  { label: 'Projects Built', value: '2' },
  { label: 'CGPA (MCA)', value: '7.8' },
]
