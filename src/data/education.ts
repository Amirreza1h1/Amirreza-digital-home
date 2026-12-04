import { assetPath } from '@/lib/asset-path';
import type { Education, TeachingRole } from '@/types/education';

export interface Certificate {
  title: string;
  issuer: string;
  duration?: string;
  issuedDate?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  status: 'completed' | 'in-progress' | 'planned';
  description: string;
}

export const education: Education[] = [
  {
    institution: 'Islamic Azad University, Mashhad Branch',
    degree: 'Master of Science',
    field: 'Computer Engineering — Artificial Intelligence',
    startDate: '2025-09',
    endDate: null,
    status: 'on-hold',
    note: 'Studies are on hold after moving to Canada for immigration. The program may be cancelled.',
    gpa: null,
    gpaScale: null,
    coursework: [],
  },
  {
    institution: 'Quchan University of Technology',
    degree: 'Bachelor’s degree',
    field: 'Computer Engineering',
    startDate: '2020-09',
    endDate: '2025-07-20',
    status: 'completed',
    gpa: '14.69',
    gpaScale: '20',
    // Verified against the supplied transcript, pages 1–3.
    coursework: [
      { title: 'Project', grade: '20 / 20' },
      { title: 'Discrete Mathematics (B.Sc.)', grade: '16.73 / 20' },
      { title: 'Differential Equations (B.Sc.)', grade: '19.00 / 20' },
      { title: 'Network Security (B.Sc.)', grade: '16.00 / 20' },
      { title: 'Algorithm Design (B.Sc.)', grade: '16.40 / 20' },
      { title: 'Applied Linear Algebra (B.Sc.)', grade: '16.30 / 20' },
    ],
    labResults: [
      { title: 'Logic Circuits Lab', grade: '20 / 20' },
      { title: 'Electrical and Electronic Circuits Lab', grade: '20 / 20' },
      { title: 'Microprocessor I Lab', grade: '18.75 / 20' },
      { title: 'Computer Architecture Lab', grade: '18.50 / 20' },
    ],
    project: {
      title: "Cowards' Game Simulation",
      url: 'https://github.com/Amirreza1h1/University/tree/main/Bachelor%20(BS)/Final%20Project',
    },
  },
];
export const teachingRoles: TeachingRole[] = [];
export const certificates: Certificate[] = [
  {
    title: 'Intermediate Machine Learning',
    issuer: 'Kaggle',
    issuedDate: '3 December 2026',
    status: 'completed',
    image: assetPath('/Kaggle/Amirreza Hajizadeh - Intermediate Machine Learning.png'),
    imageWidth: 4800,
    imageHeight: 2960,
    description: 'Completed the Intermediate Machine Learning course through Kaggle Learn.',
  },
  {
    title: 'Pandas',
    issuer: 'Kaggle',
    issuedDate: '20 November 2026',
    status: 'completed',
    image: assetPath('/Kaggle/Amirreza Hajizadeh - Pandas.png'),
    imageWidth: 4800,
    imageHeight: 2960,
    description: 'Completed the Pandas course through Kaggle Learn.',
  },
  {
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    issuedDate: '18 November 2026',
    status: 'completed',
    image: assetPath('/Kaggle/Amirreza Hajizadeh - Intro to Machine Learning.png'),
    imageWidth: 4800,
    imageHeight: 2960,
    description: 'Completed the Intro to Machine Learning course through Kaggle Learn.',
  },
  {
    title: 'Python',
    issuer: 'Kaggle',
    issuedDate: '15 November 2026',
    status: 'completed',
    image: assetPath('/Kaggle/Amirreza Hajizadeh - Python.png'),
    imageWidth: 4800,
    imageHeight: 2960,
    description: 'Completed the Python course through Kaggle Learn.',
  },
  {
    title: 'Intro to Programming',
    issuer: 'Kaggle',
    issuedDate: '7 November 2026',
    status: 'completed',
    image: assetPath('/Kaggle/Amirreza Hajizadeh - Intro to Programming.png'),
    imageWidth: 4800,
    imageHeight: 2960,
    description: 'Completed the Intro to Programming course through Kaggle Learn.',
  },
  {
    title: 'Python Intermediate',
    issuer: 'Sololearn',
    issuedDate: '21 October 2024',
    status: 'completed',
    image: assetPath('/Intermediate.jpg'),
    description:
      'Completed the Python Intermediate course, demonstrating theoretical and practical understanding.',
  },
  {
    title: 'Introduction to Python',
    issuer: 'Sololearn',
    issuedDate: '26 August 2023',
    status: 'completed',
    image: assetPath('/beginner.jpg'),
    description:
      'Completed the Introduction to Python course, demonstrating theoretical and practical understanding.',
  },
  {
    title: 'Fundamentals of Agents',
    issuer: 'Hugging Face',
    duration: 'Planned learning goal',
    status: 'planned',
    description:
      'Target credential in my Applied AI roadmap, through the AI Agents Course. Not yet earned; verification details will be added after completion.',
  },
  {
    title: 'Further AI Learning',
    issuer: 'Hugging Face',
    duration: 'Planned learning goal',
    status: 'planned',
    description:
      'Plan to pursue further learning and available certificates related to AI, language models, and agents. Specific courses have not yet been selected.',
  },
  {
    title: 'Data Science and Machine Learning',
    issuer: 'Kaggle',
    duration: 'Planned learning goal',
    status: 'planned',
    description:
      'Plan to pursue Kaggle learning certificates in data science and machine learning. Specific courses have not yet been selected.',
  },
];
