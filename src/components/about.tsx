'use client'

import Image from 'next/image'

export function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-gradient-to-b from-[#020617] via-[#0a1a3a] to-[#030712] py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="bg-blue-900/20 dark:bg-black/30 rounded-3xl backdrop-blur-md p-8 space-y-6 border border-blue-800/40 shadow-lg shadow-blue-900/40">
              <h3 className="text-2xl font-extrabold mb-4 flex items-center gap-2">
                Hi, I'm{' '}
                <span className="interactive-name">Brigitha Paetricea</span>
              </h3>

              <p className="text-gray-300 leading-relaxed text-sm">
                I am a software engineering student who is passionate about frontend web development and UI/UX design. 
                I enjoy exploring new technologies and applying them to challenging projects.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm">
                With experience in HTML, CSS, JavaScript, and modern frameworks such as React and Next.js,
                I strive to create engaging and responsive user experiences.

              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <button className="border border-sky-500 text-sky-400 hover:bg-sky-700 hover:text-white px-6 py-3 rounded-full font-semibold transition-transform duration-300 hover:scale-105 shadow-lg shadow-sky-500/30">
                  Download CV
                </button>
              </div>
            </div>
          </div>

          {/* Right Content - Photo */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72 rounded-xl overflow-hidden shadow-2xl cursor-pointer transform transition-transform duration-500 hover:scale-105 hover:shadow-sky-600">
              <Image
                src="/gita.jpeg"
                alt="Foto gita"
                fill
                sizes="(max-width: 768px) 100vw, 288px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end justify-center p-4">
                <p className="text-white text-center text-lg font-semibold">
                  Brigitha Paetricea
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles for interactive name */}
      <style jsx>{`
        .interactive-name {
          font-weight: 900;
          cursor: pointer;
          display: inline-block;
          color: #38bdf8;
          font-size: inherit;

          overflow: hidden;
          border-right: 0.15em solid #38bdf8;
          white-space: nowrap;
          width: 0;
          animation: typing 3s steps(18, end) forwards,
          blink 0.75s step-end infinite;
        }

        @keyframes typing {
          from {
            width: 0;
          }
          to {
            width: 18ch;
          }
        }

        @keyframes blink {
          from,
          to {
            border-color: transparent;
          }
          50% {
            border-color: #38bdf8;
          }
        }

        .interactive-name:hover {
          transform: scale(1.05);
          color: #0ea5e9;
        }
      `}</style>
    </section>
  )
}
