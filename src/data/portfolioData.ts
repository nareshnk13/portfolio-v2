import aiAssistantCoverImg from '../assets/AI Assistant Adoption Predictor.jpg'
import donBoscoLogo from '../assets/don.png'
import mgrLogo from '../assets/mgr.png'
import onlineBusPassCoverImg from '../assets/onlinebuspassmanagement.jpg'
import petBreedFinderImg from '../assets/pet-breed-finder.jpg'
import unomLogo from '../assets/unom.png'
import vvvGrandHotelImg from '../assets/vvv-grand-hotel.jpg'
import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LabEntry,
  NavItem,
  ProjectItem,
  SiteProfile,
  SkillGroup,
} from '../types/portfolio'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Labs & Write-ups', to: '/labs' },
  { label: 'Contact', to: '/contact' },
]

export const SITE_PROFILE: SiteProfile = {
  name: 'K Naresh Kumar',
  roleHeadline: 'Software Development and Networking',
  location: 'Chennai, Tamil Nadu',
  introSummary:
    'Computer Science graduate seeking opportunities in Software Development and Networking, eager to contribute to real-world projects, solve technical challenges, and develop reliable, efficient solutions while advancing professional expertise.',
  email: 'nareshkumarnk013@gmail.com',
  profileLinks: [
    {
      platform: 'LinkedIn',
      username: 'nareshnk013',
    },
    {
      platform: 'GitHub',
      username: 'nareshnk13',
    },
    {
      platform: 'Portfolio',
      username: 'nareshkumarportfolio',
    },
  ],

}

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'unom-technical-associate',
    role: 'Technical Associate',
    organization: 'University of Madras',
    period: 'May 2026 – Present',
    highlights: [
      'Developed and contributed to real-time web applications, implementing modern technologies to deliver efficient, scalable, and user-focused solutions.',
      'Provided technical support and IT infrastructure assistance, troubleshooting system issues and ensuring smooth day-to-day technology operations at the University of Madras.',
    ],
  },
  {
    id: 'unom-web-intern',
    role: 'Web Development Intern (e-Governance)',
    organization: 'University of Madras',
    period: 'January – April 2026',
    highlights: [
      'Contributed to the University of Madras website upgrade, developing PHP and SQL Server backend modules, database integrations, and dynamic features for a live institutional platform.',
      'Refactored backend code, enhanced application performance, and collaborated on feature development, testing, and production deployment.',
    ],
  },
  {
    id: 'lnt-soc-intern',
    role: 'SOC Intern',
    organization: 'Larsen & Toubro Technologies Pvt. Ltd.',
    period: 'May – June 2025',
    highlights: [
      'Monitored SOC dashboards and security alerts, supporting faster threat classification.',
      'Gained hands-on experience with endpoint security, vulnerability assessment, and incident response workflows.',
      'Documented investigations and enhanced the internal knowledge base for team onboarding.',
    ],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Python', 'PHP', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'libraries-frameworks',
    title: 'Libraries & Frameworks',
    items: [
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'OpenCV',
      'DeepFace',
      'FER',
      'Streamlit',
      'Matplotlib',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['MySQL', 'SQL'],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    items: ['Git/GitHub', 'VS Code', 'Power BI'],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    id: 'msc-cs',
    degree: 'M.Sc. Computer Science',
    institution: 'University of Madras',
    period: '2024–2026',
    logo: unomLogo,
    logoAlt: 'University of Madras logo',
  },
  {
    id: 'bsc-cs',
    degree: 'B.Sc. Computer Science',
    institution: 'Dr. M.G.R. University',
    period: '2021–2024',
    score: 'CGPA: 7.5',
    logo: mgrLogo,
    logoAlt: 'Dr. M.G.R. University logo',
  },
  {
    id: 'hsc',
    degree: 'HSC (Class XII)',
    institution: 'Don Bosco Matriculation Hr. Sec. School',
    period: '2021',
    score: '81%',
    logo: donBoscoLogo,
    logoAlt: 'Don Bosco Matriculation Hr. Sec. School logo',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-nptel-cloud',
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: 'April 2024',
  },
  {
    id: 'cert-udemy-networking',
    title: 'Networking Fundamentals & IP Subnetting',
    issuer: 'Udemy',
    date: 'March 2025',
  },
  {
    id: 'cert-cisco-endpoint',
    title: 'Endpoint Security',
    issuer: 'Cisco Networking Academy',
    date: 'January 2026',
  },
]

/**
 * Two-project selection featured on the resume.
 */
export const RESUME_PROJECTS: ProjectItem[] = [
  {
    id: 'ai-assistant-adoption-predictor',
    title: 'AI Assistant Adoption Predictor — Student Life Study',
    category: 'Machine Learning & Data',
    status: 'Resume Project',
    description:
      'Interactive AI Usage Analytics Dashboard built with Python and Streamlit for descriptive, diagnostic, predictive, and prescriptive analytics, using Machine Learning models, PCA, K-Means Clustering, and Chi-Square/T-Test statistical analysis via Scikit-Learn and SciPy.',
    technologies: [
      'Python',
      'Streamlit',
      'Scikit-Learn',
      'SciPy',
      'PCA',
      'K-Means Clustering',
    ],
    image: aiAssistantCoverImg,
    imageAlt: 'Student using an AI assistant in a library for the AI Assistant Adoption Predictor study',
    links: [],
  },
  {
    id: 'online-bus-pass-management',
    title: 'Online Bus Pass Management System',
    category: 'Software & Web',
    status: 'Resume Project',
    description:
      'Full-stack bus pass system built with Django and Flutter featuring JWT authentication, role-based access for passengers, conductors, and admins, and a mobile QR scanner enforcing a 2-scan limit for students and unlimited scans for public passengers.',
    technologies: ['Django', 'Flutter', 'JWT', 'QR Codes'],
    image: onlineBusPassCoverImg,
    imageAlt: 'Mobile bus ticket and pass illustration for Online Bus Pass Management System',
    links: [],
  },
]

/**
 * Additional portfolio projects kept separate from the resume's two-project selection.
 */
export const ADDITIONAL_PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'university-network-bms',
    title: 'University Network Management / BMS',
    category: 'Networking',
    status: 'Portfolio Project',
    description:
      'A web-based university building and network management system built with Node.js, Express, and MySQL, featuring building, floor, room, department, employee, and network-management functionality.',
    technologies: ['Node.js', 'Express', 'MySQL'],
    links: [],
  },
  {
    id: 'music-recommendation-system',
    title: 'Music Recommendation System',
    category: 'Machine Learning & Data',
    status: 'Portfolio Project',
    description:
      'A music recommendation system using MFCC audio features and listening behavior, with Spotify integration.',
    technologies: ['MFCC Audio Features', 'Spotify Integration'],
    links: [],
  },
  {
    id: 'vvv-grand-hotel',
    title: 'VVV Grand Hotel',
    category: 'Software & Web',
    status: 'Portfolio Project',
    description:
      'Responsive hotel booking website showcasing rooms, galleries, nearby attractions, and contact information.',
    technologies: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Lucide Icons'],
    image: vvvGrandHotelImg,
    imageAlt: 'Boutique hotel room overlooking green hills for VVV Grand Hotel',
    githubUrl: 'https://github.com/nareshnk13/vvv-grand-hotel-',
    links: [],
  },
  {
    id: 'pet-breed-finder',
    title: 'Pet Breed Finder',
    category: 'Machine Learning & Data',
    status: 'Portfolio Project',
    description:
      'Streamlit web app using TensorFlow MobileNetV2 to classify dog photos across 120 breeds.',
    technologies: [
      'Python',
      'Streamlit',
      'TensorFlow',
      'MobileNetV2',
      'NumPy',
      'Pandas',
    ],
    image: petBreedFinderImg,
    imageAlt: 'Four dog breeds featured in the Pet Breed Finder application',
    githubUrl: 'https://github.com/nareshnk13/Pet-Breed-Finder',
    links: [],
  },
]

/**
 * Full portfolio project list combining resume projects and additional portfolio projects.
 */
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  ...RESUME_PROJECTS,
  ...ADDITIONAL_PORTFOLIO_PROJECTS,
]

export const LAB_ENTRIES: LabEntry[] = []
