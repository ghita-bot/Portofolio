'use client'

import { useState, ReactNode } from 'react'
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaPython,
  FaGithub,
  FaExternalLinkAlt,
  FaFolderOpen,
  FaBolt,
  FaReact,
  FaDatabase,
} from 'react-icons/fa'
import { SiTailwindcss, SiFigma, SiExpress, SiSupabase, SiReact } from 'react-icons/si'
import Image from 'next/image'

interface Project {
  id: number
  title: string
  description: string
  image: string
  category: string
  technologies: string[]
  github: string
  live: string
}

interface Tech {
  name: string
  icon: ReactNode
  color: string
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<'project' | 'tech-stack'>('project')

  const categories = [
    { id: 'project', name: 'Project', icon: <FaFolderOpen className="text-xl" /> },
    { id: 'tech-stack', name: 'Tech Stack', icon: <FaBolt className="text-xl" /> },
  ]

  const projects = [
    {
      id: 1,
      title: 'Portfolio React',
      description: 'A modern portfolio website built with React and Next.js, showcasing character development and personal branding.',
      image: '/Screenshot 2025-09-05 161657.jpg',
      category: 'project',
      technologies: ['React', 'Next.js', 'Tailwind'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 2,
      title: 'Cgflix',
      description: 'Frontend aplikasi nonton film online dan berbayar',
      image: '/cdn.jpg',
      category: 'project',
      technologies: ['HTML', 'Tailwind', 'cdn.js', 'JavaScript', 'Bootstrap'],
      github: 'https://github.com/ghita-bot/cgflix-cdn',
      live: 'https://ghita-bot.github.io/cgflix-cdn/',
    },
    {
      id: 3,
      title: 'E-commerce Platform',
      description: 'Frontend e-commerce gaming with payment integration and admin dashboard.',
      image: '/commerce.jpg',
      category: 'project',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Tailwind'],
      github: 'https://github.com/ghita-bot/Web-E-Commerce',
      live: 'https://ghita-bot.github.io/Web-E-Commerce/',
    },
    {
      id: 4,
      title: 'Perpustakaan Digital',
      description: 'a complete digital library with CRUD, role assignment, borrowing, fines, return times, and more.',
      image: '/Screenshot 2026-06-25 215935.png',
      category: 'project',
      technologies: ['React Native', 'Next.js',  'sql-database', 'Tailwind', 'Express'],
      github: 'https://github.com/ghita-bot/perpustakaan-digital',
      live: 'https://example.com',
    },
    {
      id: 5,
      title: 'Laporan Masyarakat',
      description: 'a complete digital library with CRUD, role assignment, borrowing, fines, return times, and more.',
      image: '/Screenshot 2026-06-25 224953.jpg',
      category: 'project',
      technologies: ['React Native', 'Next.js',  'sql-database', 'Tailwind', 'Supabase', 'Express'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
     {
      id: 6,
      title: 'Silent Voice',
      description: 'Silent Voice is an AI-powered platform that translates speech into sign language and gestures into text or speech to enable accessible communication.',
      image: '/SILENTTTTTTTTTT.jpg',
      category: 'project',
      technologies: ['Next.js',  'Ai-Hand landmarks', 'Tailwind', 'Supabase', 'Express'],
      github: 'https://github.com/ghita-bot/silent-voice',
      live: 'https://example.com',
    },
  ]

  const techStack = [
    { name: 'HTML', icon: <FaHtml5 />, color: 'from-orange-500 to-red-500' },
    { name: 'CSS', icon: <FaCss3Alt />, color: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', icon: <FaJsSquare />, color: 'from-yellow-400 to-orange-500' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'from-cyan-400 to-blue-500' },
    { name: 'Sql-database', icon: <FaDatabase />, color: 'from-cyan-400 to-white-500' },
    { name: 'Python', icon: <FaPython />, color: 'from-indigo-500 to-purple-600' },
    { name: 'Figma', icon: <SiFigma />, color: 'from-red-600 to-purple-800 ' },
    { name: 'React', icon: <FaReact />, color: 'from-blue-600 to black' },
    { name: 'Express', icon: <SiExpress />, color: 'from-yellow-400 to-orange-600' },
    { name: 'Supabase', icon: <SiSupabase />, color: 'from-green-500 to-black-600' },
    { name: 'React Native', icon: <SiReact />, color: 'from-cyan-400 to-blue-500' },
  ]

  const getFilteredContent = () => {
    switch (activeCategory) {
      case 'project': return projects
      case 'tech-stack': return techStack
      default: return projects
    }
  }

  const renderProjectCard = (project: Project, index: number) => (
    <div
      key={project.id}
      className="bg-gradient-to-br from-[#0a1a3d] to-[#112b5f] rounded-2xl shadow-lg overflow-hidden group hover:scale-105 transition-all duration-300 border border-white/10"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          width={400}
          height={250}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition">
            <FaGithub className="text-xl text-white" />
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition">
            <FaExternalLinkAlt className="text-xl text-white" />
          </a>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-white group-hover:text-sky-400 transition">
          {project.title}
        </h3>
        <p className="text-gray-300 text-sm mb-4 line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, techIndex) => (
            <span key={techIndex} className="px-3 py-1 text-xs bg-sky-500/20 text-sky-300 rounded-full">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )

  const renderTechStackGrid = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
      {techStack.map((tech, index) => (
        <div
          key={tech.name}
          className="rounded-2xl shadow-lg p-6 text-center group hover:scale-110 transition-all duration-300 cursor-pointer border border-sky-600/20"
        >
          <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-4xl text-white group-hover:shadow-xl transition`}>
            {tech.icon}
          </div>
          <h3 className="text-white font-medium group-hover:text-sky-400 transition">{tech.name}</h3>
        </div>
      ))}
    </div>
  )

  return (
    <section id="projectsss" className="py-20 px-4 bg-gradient-to-b from-[#020b25] via-[#081f45] to-[#040516] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">Portfolio Showcase</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A collection of my work, education, and technical expertise
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="glass-card p-2 rounded-full bg-black/20 backdrop-blur-md">
            <div className="flex space-x-2">
              {categories.map(({ id, name, icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveCategory(id as 'project' | 'tech-stack')}
                  className={`px-8 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                    activeCategory === id
                      ? 'bg-gradient-to-r from-sky-500 to-blue-700 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700/30'
                  }`}
                >
                  {icon}
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="min-h-[600px]">
          {activeCategory === 'tech-stack' ? (
            renderTechStackGrid()
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {getFilteredContent().map((item, index) =>
                renderProjectCard(item as Project, index)
              )}
            </div>
          )}
        </div>

        {activeCategory === 'project' && (
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-sky-600 to-blue-800 hover:from-sky-500 hover:to-blue-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg">
              View More
            </button>
          </div>
        )}
      </div>
    </section>
  )
}