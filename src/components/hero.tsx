'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export function Hero() {
  const [currentText, setCurrentText] = useState(0)
  const texts = ['Web Junior Developer', 'Frontend Enthusiast', 'UI/UX Specialist']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4 bg-gradient-to-b from-gray-900 via-slate-900 to-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              <span className="block text-white">Welcome to</span>
              <span className="block bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
                Ghita's Portfolio
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-lg">
              Software engineering Student
            </p>
            <div className="h-8">
              <p className="text-lg lg:text-xl text-gray-400">
                {texts[currentText]}
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-gradient-to-r from-cyan-500 via-sky-600 to-blue-700 hover:from-cyan-600 hover:via-sky-700 hover:to-blue-800 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Hire Me
            </button>
            <button className="border border-sky-500 text-sky-400 hover:bg-sky-600 hover:text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105">
              Portfolio
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">6+</div>
              <div className="text-sm text-gray-400">Project</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">2</div>
              <div className="text-sm text-gray-400">Designs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">0</div>
              <div className="text-sm text-gray-400">Awards</div>
            </div>
          </div>
        </div>

        {/* Right Content - 3D Laptop */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative floating-animation">
            <div className="relative w-80 h-60 perspective-1000">
              {/* Laptop Screen */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-2xl transform rotate-x-15 rotate-y-12">
                <div className="p-4 h-full bg-gradient-to-br from-sky-900/20 via-blue-900/20 to-cyan-900/20 rounded-lg backdrop-blur-sm">
                  <div className="w-full h-4 bg-gray-700 rounded mb-4"></div>
                  <div className="space-y-3">
                    <div className="w-3/4 h-3 bg-cyan-400/50 rounded"></div>
                    <div className="w-full h-3 bg-gray-600 rounded"></div>
                    <div className="w-2/3 h-3 bg-gray-600 rounded"></div>
                  </div>
                  <div className="absolute bottom-4 right-4 w-20 h-12 bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600 rounded opacity-80"></div>
                </div>
              </div>
              
              {/* Laptop Base */}
              <div className="absolute top-48 left-2 right-2 h-8 bg-gray-800 rounded-b-lg shadow-lg transform rotate-x-75"></div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-sky-500/20 to-blue-600/20 rounded-lg blur-xl transform scale-110"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}
