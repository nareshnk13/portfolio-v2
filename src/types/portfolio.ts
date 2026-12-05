export type FocusCategory =
  | 'Software & Web'
  | 'Networking'
  | 'Linux & Systems'

export interface NavItem {
  label: string
  to: string
}

export interface FocusArea {
  id: string
  title: string
  category: FocusCategory
  summary: string
  topics: string[]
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
  isPlaceholder?: boolean
}

export interface LabEntry {
  id: string
  title: string
  topic: FocusCategory
  dateLabel: string
  summary: string
  keyTakeaways: string[]
  tools: string[]
  isPlaceholder?: boolean
}

export interface ProfileLink {
  label: string
  handle: string
  url: string
  note?: string
}

export interface SiteProfile {
  name: string
  roleHeadline: string
  locationPlaceholder: string
  availability: string
  introSummary: string
  email: string
  profileLinks: ProfileLink[]
}
