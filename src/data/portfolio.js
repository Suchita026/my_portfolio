import profileImage from '../assets/profile.jpg'
import dataIntegrationImage from '../assets/data-integration.svg'
import coachingSystemImage from '../assets/coaching-system.svg'

export const portfolio = {
  name: 'Suchita',
  profile: {
    name: 'Suchita',
    role: 'Full Stack Developer',
    headline: 'Building digital',
    headlineSecondLine: 'with',
    headlineAccent: 'purpose.',
    introduction: 'Full Stack Developer with 1 year of experience building responsive web applications and reliable RESTful APIs using Python, FastAPI, Node.js, React.js, and Next.js.',
    image: profileImage,
    imageAlt: 'Suchita Kale, Full Stack Developer',
    note: 'Available for opportunities',
    stats: [
      { value: '1+', label: 'Year experience' },
      { value: '11', label: 'Core technologies' },
      { value: '5', label: 'Key achievements' },
    ],
  },
  projects: [
    {
      title: 'Data Integration Tool',
      category: 'React · FastAPI · MSSQL · 2026',
      description: 'An ETL platform for extracting, transforming, and loading data across databases and systems. Includes REST APIs for connectors, scheduling, configuration, and execution logs.',
      image: dataIntegrationImage,
      imageAlt: 'Data Integration Tool dashboard showing source, transformation, and destination workflow',
    },
    {
      title: 'Coaching Institute Management System',
      category: 'Node.js · MySQL · Bootstrap · 2026',
      description: 'A web-based management system for student and course data, with structured CRUD operations and an accessible responsive interface.',
      image: coachingSystemImage,
      imageAlt: 'Coaching Institute Management System dashboard showing student and course records',
    },
  ],
  about: {
    heading: 'A little about',
    headingAccent: 'me.',
    description: 'I develop end-to-end features by integrating frontend and backend systems, with hands-on experience in API development, database design, testing, and query optimization. I enjoy turning technical requirements into practical, scalable solutions.',
    skills: ['Python', 'JavaScript', 'React.js', 'Next.js', 'Node.js', 'FastAPI', 'Django', 'MySQL', 'MSSQL', 'MongoDB', 'REST APIs'],
    experience: [
      { title: 'Full Stack Developer', detail: 'Beonexpert Technologies Pvt. Ltd., Ahilyanagar · Jul 2026 – Present' },
      { title: 'Full Stack Web Developer Intern', detail: 'a2z IT Hub Pvt. Ltd., Ahilyanagar · Jan 2026 – Jun 2026' },
    ],
    education: [
      { title: 'MCA · 8.48/10', detail: 'Padmashree Dr. Vithalrao Vikhe Patil Foundation IBMRD · 2024–26' },
      { title: 'BBA(CA) · 9.53/10', detail: 'BCA Women’s College, Kopargaon · 2021–24' },
      { title: 'HSC · 94.33%', detail: 'N.P.P. Jr College, Kopargaon · 2020–21' },
      { title: 'SSC · 89.20%', detail: 'KPMV School, Vaijapur · 2018–19' },
    ],
    achievements: [
      'General Secretary, College · 2023–24',
      'NPTEL Elite+ in DSA & Java Programming',
      'Infosys certifications in Python, Data Science, and AI',
      'Avishkar: BrainTalk Device and Portable Sonography Machine',
      'Published research on the future and effective use of AI',
    ],
  },
  contact: {
    heading: 'Have a project',
    headingSecondLine: 'in',
    headingAccent: 'mind?',
    description: 'I am open to full-stack development opportunities and conversations about building reliable, useful digital products.',
    email: 'suchitakale47@gmail.com',
    phone: '+91 9322694204',
    social: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/suchita-kale-5a2948237' },
      { label: 'GitHub', href: 'https://github.com/Suchita026' },
    ],
  },
}