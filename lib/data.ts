export const PROFILE = {
  name: 'Krushna Bhutare',
  fullName: 'Krushna Sanjay Bhutare',
  email: 'krushnabhutare2021@gmail.com',
  location: 'Pune, Maharashtra, India',
  linkedin: 'https://www.linkedin.com/in/krushna-bhutare-9b52a22a2',
  github: 'https://github.com/krushna127',
  resume: 'https://drive.google.com/file/d/1oaY1Cbi-sltSEkzheP9btcSyU0SK3EYo/view?usp=sharing',
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const

export const ROLES = [
  'Aspiring Data Scientist',
  'Machine Learning Developer',
  'Python Developer',
  'Computer Engineering Student',
]

export const SKILL_GROUPS = [
  { title: 'Programming', icon: 'code', items: ['Python', 'SQL', 'C++', 'Java'] },
  {
    title: 'Libraries',
    icon: 'library',
    items: ['Pandas', 'NumPy', 'Seaborn', 'Scikit-learn', 'TensorFlow'],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    items: ['Jupyter Notebook', 'Git', 'Power BI', 'Excel', 'Tableau', 'FastAPI'],
  },
  {
    title: 'Core Concepts',
    icon: 'brain',
    items: ['Data Preprocessing', 'Exploratory Data Analysis', 'Machine Learning', 'API Development'],
  },
] as const

export const EXPERIENCE = [
  {
    role: 'Data Science Intern',
    company: 'Krutanic',
    duration: 'January 2026 – March 2026',
    points: [
      'Performed data preprocessing and exploratory data analysis on structured datasets.',
      'Worked with Python libraries such as Pandas and NumPy for data handling.',
      'Assisted in applying basic machine learning concepts during training tasks.',
      'Collaborated on project tasks and followed best practices in code organization.',
    ],
  },
]

// Replace `github` with real repository URLs once available.
export const PROJECTS = [
  {
    title: 'Diwali Sales Data Analysis',
    image: '/projects/diwali-sales.png',
    description:
      'Analyzed customer purchasing behavior using Python. Performed data cleaning and exploratory data analysis using Pandas and NumPy. Created visualizations to understand customer behavior and sales trends.',
    tech: ['Python', 'Pandas', 'NumPy', 'Data Analysis', 'Data Visualization'],
    github: PROFILE.github,
    githubIsPlaceholder: true,
  },
  {
    title: 'Car Price Prediction',
    image: '/projects/car-price.png',
    description:
      'Developed a regression-based machine learning model to predict car prices. Applied data preprocessing and feature engineering techniques and evaluated model performance using Scikit-learn.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning'],
    github: PROFILE.github,
    githubIsPlaceholder: true,
  },
  {
    title: 'Graphical Password System',
    tag: 'PBL Project',
    image: '/projects/graphical-password.png',
    description:
      'Implemented pixel-coordinate-based authentication logic for image-based passwords. Developed REST APIs using FastAPI for authentication workflows and integrated frontend interaction with backend APIs.',
    tech: ['Python', 'FastAPI', 'REST API', 'HTML', 'CSS', 'JavaScript'],
    github: PROFILE.github,
    githubIsPlaceholder: true,
  },
]

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering – Computer Engineering',
    school: 'MES Wadia College of Engineering, Pune',
    board: 'Savitribai Phule Pune University (SPPU)',
    period: '2023 – 2027',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) – Science',
    school: 'Parner Public School & Jr. College of Engineering, Parner',
    board: null,
    period: '2023',
  },
]

export const CERTIFICATIONS = [
  { title: 'Data Science Professional Certificate', issuer: 'Coursera', date: 'In Progress', inProgress: true },
  { title: 'Data Science Methodology', issuer: 'IBM (Coursera)', date: 'March 2026', inProgress: false },
  { title: 'BCG Data Science Job Simulation', issuer: 'Forage', date: 'August 2025', inProgress: false },
]
