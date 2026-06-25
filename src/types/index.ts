export interface Project {
  id: number
  title: string
  description: string
  image: string
  category: 'web' | 'mobile' | 'design'
  technologies: string[]
  github: string
  live: string
}

export interface Skill {
  name: string
  level: number
}

export interface ContactInfo {
  icon: string
  title: string
  value: string
  link: string
}

export interface SocialLink {
  name: string
  icon: string
  link: string
}

export interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface NavItem {
  name: string
  href: string
}

export interface Category {
  id: string
  name: string
}