import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const RESUME_DATA = {
  name: 'MD Shaz Ahmed',
  title: 'Full Stack Developer',
  phone: '+91 8867334395',
  email: 'shazahmed290@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mdshazahmed',
  github: 'https://github.com/shaz290',
  summary:
    'Full stack developer with 5.5 years of experience building healthcare and enterprise HCM platforms using C#, ASP.NET Core, SQL Server, MySQL, and React.js. Develop HCM workflows and mentor a team of 3 engineers. Experienced in microservices migration, CQRS, Apache Kafka event-driven architecture, REST API design, SQL performance tuning, and production support.',
  experience: [
    {
      company: 'Grasko Solution Pvt Ltd',
      location: 'Bangalore',
      role: 'Full Stack Developer',
      period: 'June 2021 – Present',
      duration: '5.5 Years',
      responsibilities: [
        'Build healthcare and enterprise HCM features across APIs, data layers, and React interfaces',
        'Contribute to migrating an HCM module from a monolith to microservices for independent deployments',
        'Use CQRS and Apache Kafka workflows to separate services and support asynchronous communication',
        'Design and maintain ASP.NET Core REST APIs and third-party fax and telephony integrations',
        'Improve production responsiveness by tuning SQL Server and MySQL queries, procedures, and indexes',
        'Mentor three engineers and support production quality through issue resolution, code review, and unit tests',
      ],
    },
  ],
  skills: {
    languages: [
      { name: 'C#', level: 92 },
      { name: 'SQL', level: 88 },
      { name: 'JavaScript', level: 72 },
    ],
    backend: [
      { name: 'ASP.NET Core', level: 92 },
      { name: '.NET 5 / 6 / 8 / 10', level: 90 },
      { name: 'Entity Framework', level: 85 },
      { name: 'ADO.NET', level: 83 },
      { name: 'LINQ', level: 85 },
    ],
    database: [
      { name: 'SQL Server', level: 88 },
      { name: 'MySQL', level: 74 },
    ],
    messaging: [{ name: 'Apache Kafka', level: 78 }],
    frontend: [
      { name: 'React.js', level: 68 },
      { name: 'Next.js', level: 62 },
    ],
  },
  techStack: [
    { name: 'C#', icon: '⚡', category: 'Language' },
    { name: 'ASP.NET Core', icon: '🔷', category: 'Framework' },
    { name: '.NET 8', icon: '🟣', category: 'Framework' },
    { name: 'SQL Server', icon: '🗄️', category: 'Database' },
    { name: 'MySQL', icon: '🐬', category: 'Database' },
    { name: 'Apache Kafka', icon: '📨', category: 'Messaging' },
    { name: 'Entity Framework', icon: '🔗', category: 'ORM' },
    { name: 'CQRS', icon: '🏗️', category: 'Pattern' },
    { name: 'Microservices', icon: '🧩', category: 'Architecture' },
    { name: 'React.js', icon: '⚛️', category: 'Frontend' },
    { name: 'Next.js', icon: '▲', category: 'Frontend' },
    { name: 'LINQ', icon: '🔍', category: 'Library' },
  ],
  certifications: [
    {
      title: '.NET Course Certification',
      platform: 'Udemy',
      description: 'Comprehensive .NET development training covering modern patterns and practices.',
    },
    {
      title: 'ASP.NET Core Web APIs with .NET 8',
      platform: 'Udemy',
      description: 'Built production-ready Web APIs using ASP.NET Core and the latest .NET 8 features.',
    },
  ],
  education: [
    {
      degree: 'B.E. Computer Science',
      institution: 'University',
      board: 'N/A',
      year: '2015 – 2019',
      score: 'CGPA 6.5',
    },
    {
      degree: 'Class XII',
      institution: 'Higher Secondary',
      board: 'Odisha Board',
      year: '2015',
      score: '64%',
    },
    {
      degree: 'Class X',
      institution: 'Secondary School',
      board: 'Odisha Board',
      year: '2013',
      score: '65%',
    },
  ],
}
