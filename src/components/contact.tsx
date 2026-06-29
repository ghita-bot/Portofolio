'use client'

import { 
  FaInstagram, 
  FaLinkedin, 
  FaGithub, 
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelopeOpen,
  FaTelegram,
  FaWhatsapp,
  FaCopy,
  FaCheckCircle
} from "react-icons/fa";
import { useState } from "react";

interface ContactInfo {
  icon: JSX.Element;
  title: string;
  value: string;
  link: string;
  action?: () => void;
}

interface SocialLink {
  name: string;
  icon: JSX.Element;
  link: string;
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('brigithadevina@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactInfo: ContactInfo[] = [
    {
      icon: <FaEnvelopeOpen className="text-lg" />,
      title: 'Email',
      value: 'brigithadevina@gmail.com',
      link: 'mailto:brigithadevina@gmail.com',
      action: handleCopyEmail,
    },
    {
      icon: <FaPhone className="text-lg" />,
      title: 'Phone',
      value: '0812-8805-8790',
      link: 'https://wa.me/qr/J4BUWXCSWQEKO1',
    },
    {
      icon: <FaMapMarkerAlt className="text-lg" />,
      title: 'Location',
      value: 'Depok, Indonesia',
      link: 'https://maps.google.com/?q=Depok+Indonesia',
    }
  ];

  const socialLinks: SocialLink[] = [
    { name: 'Instagram', icon: <FaInstagram />, link: 'https://www.instagram.com/brigithaa.__?igsh=MTdseG1xMzQ4c282Yw==' },
    { name: 'LinkedIn', icon: <FaLinkedin />, link: '#' },
    { name: 'GitHub', icon: <FaGithub />, link: 'https://github.com/ghita-bot' },
    { name: 'Telegram', icon: <FaTelegram />, link: 'https://telegram.me/ghitaadevv' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020b25] via-[#031b4b] to-[#050516] text-white overflow-hidden relative">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <section id="contact" className="py-16 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-sm lg:text-base">
              Feel free to reach out — I'm always open to new ideas and collaborations.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-purple-400 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Contact Info (Center) */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl hover:shadow-sky-500/10 transition-shadow duration-300">
              <h3 className="text-lg font-bold mb-4 text-center bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
                Contact Info
              </h3>
              <div className="space-y-3">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="text-sky-400 group-hover:text-purple-300 transition-colors duration-200 text-xl">
                        {info.icon}
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="font-semibold text-white text-xs uppercase tracking-wider opacity-70">
                          {info.title}
                        </h4>
                        <p className="text-gray-200 group-hover:text-white transition-colors duration-200 text-sm truncate">
                          {info.value}
                        </p>
                      </div>
                    </div>
                    {info.action && (
                      <button
                        onClick={info.action}
                        className="ml-2 p-2 rounded-full hover:bg-white/10 transition-all duration-200 text-gray-400 hover:text-white"
                        aria-label="Copy email"
                      >
                        {copied ? <FaCheckCircle className="text-green-400" /> : <FaCopy />}
                      </button>
                    )}
                    {!info.action && info.title === 'Phone' && (
                      <a
                        href={info.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 p-2 rounded-full hover:bg-white/10 transition-all duration-200 text-gray-400 hover:text-green-400"
                        aria-label="Chat on WhatsApp"
                      >
                        <FaWhatsapp />
                      </a>
                    )}
                    {!info.action && info.title === 'Location' && (
                      <a
                        href={info.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 p-2 rounded-full hover:bg-white/10 transition-all duration-200 text-gray-400 hover:text-sky-400"
                        aria-label="Open in maps"
                      >
                        <FaMapMarkerAlt />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Follow Me (Below, as a horizontal row) */}
          <div className="max-w-2xl mx-auto mt-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl hover:shadow-purple-500/10 transition-shadow duration-300">
              <h3 className="text-sm font-semibold mb-3 text-center text-gray-300 uppercase tracking-wider">
                Follow Me
              </h3>
              <div className="flex flex-wrap justify-center gap-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg hover:bg-gradient-to-r hover:from-sky-500/30 hover:to-purple-500/30 transition-all duration-300 group border border-transparent hover:border-white/20 text-sm"
                  >
                    <span className="text-sky-400 group-hover:text-white transition-colors duration-200 text-base">
                      {social.icon}
                    </span>
                    <span className="text-gray-300 group-hover:text-white font-medium">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Footer-like bottom line with copyright / motto */}
          <div className="mt-12 pt-6 border-t border-white/10 text-center">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Brigitha Devina{' '}
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Let's build something amazing together.
            </p>
          </div>
        </div>
      </section>

      {/* Animasi CSS inline untuk fade-in-up */}
      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  )
}