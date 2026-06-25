export const PERSONAL_INFO = {
  name: 'M Ulin Nuha',
  title: 'Web Junior Developer',
  subtitle: 'Information System Student',
  email: 'ulin@example.com',
  phone: '+62 812 3456 7890',
  location: 'Bekasi, West Java, Indonesia',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
  twitter: 'https://twitter.com',
}

export const SKILLS = [
  { name: 'HTML', level: 90 },
  { name: 'CSS', level: 85 },
  { name: 'JavaScript', level: 80 },
  { name: 'React', level: 75 },
  { name: 'Next.js', level: 70 },
  { name: 'TypeScript', level: 65 },
]

export const STATS = [
  { label: 'Projects', value: '5+' },
  { label: 'Designs', value: '10' },
  { label: 'Awards', value: '0' },
]

export const TYPEWRITER_TEXTS = [
  'Web Junior Developer',
  'Frontend Enthusiast', 
  'React Specialist'
]

export const CONTACT_INFO = [
  {
    icon: '📧',
    title: 'Email',
    value: PERSONAL_INFO.email,
    link: `mailto:${PERSONAL_INFO.email}`
  },
  {
    icon: '📱',
    title: 'Phone', 
    value: PERSONAL_INFO.phone,
    link: `tel:${PERSONAL_INFO.phone.replace(/\s/g, '')}`
  },
  {
    icon: '📍',
    title: 'Location',
    value: PERSONAL_INFO.location,
    link: '#'
  }
]

export const SOCIAL_LINKS = [
  { name: 'Instagram', icon: '📷', link: PERSONAL_INFO.instagram },
  { name: 'LinkedIn', icon: '💼', link: PERSONAL_INFO.linkedin },
  { name: 'GitHub', icon: '🐙', link: PERSONAL_INFO.github },
  { name: 'Twitter', icon: '🐦', link: PERSONAL_INFO.twitter }
]