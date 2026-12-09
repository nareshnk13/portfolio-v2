export type FocusCategory =
  | 'Software & Web'
  | 'Networking'
  | 'Machine Learning & Data'

export interface NavItem {
  label: string
  to: string
}

export interface SkillGroup {
  id: string
  title: string
  items: string[]
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  highlights: string[]
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period: string
  score?: string
  logo?: string
  logoAlt?: string
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  date: string
}

export interface ProjectLink {
  label: string
  url: string
}

export interface ProjectItem {
  id: string
  title: string
  category: FocusCategory
  status: string
  description: string
  technologies: string[]
  links: ProjectLink[]
  image?: string
  imageAlt?: string
  githubUrl?: string
  liveDemoUrl?: string
}

export interface LabEntry {
  id: string
  title: string
  topic: FocusCategory
  dateLabel: string
  summary: string
  keyTakeaways: string[]
  tools: string[]
}

export interface ProfileLink {
  platform: string
  username: string
  url?: string
}

export interface SiteProfile {
  name: string
  roleHeadline: string
  location: string
  introSummary: string
  email: string
  profileLinks: ProfileLink[]
  
}
