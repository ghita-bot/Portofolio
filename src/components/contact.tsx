'use client'

import { 
  FaInstagram, 
  FaLinkedin, 
  FaGithub, 
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelopeOpen,
  FaTelegram
} from "react-icons/fa";

interface ContactInfo {
  icon: JSX.Element;
  title: string;
  value: string;
  link: string;
}

interface SocialLink {
  name: string;
  icon: JSX.Element;
  link: string;
}

export function Contact() {
  const contactInfo: ContactInfo[] = [
    {
      icon: <FaEnvelopeOpen className="text-lg" />,
      title: 'Email',
      value: 'brigithadevina@gmail.com',
      link: 'brigithadevina@gmail.com'
    },
    {
      icon: <FaPhone className="text-lg" />,
      title: 'Phone',
      value: '0812-8805-8790',
      link: 'https://wa.me/qr/J4BUWXCSWQEKO1'
    },
    {
      icon: <FaMapMarkerAlt className="text-lg" />,
      title: 'Location',
      value: 'Depok, Indonesia',
      link: '#'
    }
  ]

  const socialLinks: SocialLink[] = [
    { name: 'Instagram', icon: <FaInstagram />, link: 'https://www.instagram.com/brigithaa.__?igsh=MTdseG1xMzQ4c282Yw==' },
    { name: 'LinkedIn', icon: <FaLinkedin />, link: 'https://linkedin.com' },
    { name: 'GitHub', icon: <FaGithub />, link: 'https://github.com/ghita-bot' },
    { name: 'Telegram', icon: <FaTelegram />, link: 'https://telegram.me/ghitaadevv' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#020b25] via-[#031b4b] to-[#050516] text-white">
      <section id="contact" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Contact Me
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-sm">
              Have questions? Send me a message, and I'll reply as soon as possible.
            </p>
          </div>

          {/* Compact Contact Info & Social Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {/* Contact Info */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 shadow-xl">
              <h3 className="text-md font-bold mb-3 bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
                Contact Info
              </h3>
              <div className="space-y-2">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="flex items-center space-x-2 p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-200 group"
                  >
                    <div className="text-sky-400 group-hover:text-purple-300 transition-colors duration-200">
                      {info.icon}
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="font-semibold text-white text-xs">{info.title}</h4>
                      <p className="text-gray-300 group-hover:text-purple-300 transition-colors duration-200 text-xs truncate">
                        {info.value}
                      </p>
                    </div>
                  </a> 
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 shadow-xl">
              <h3 className="text-md font-bold mb-3 bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
                Follow Me
              </h3>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-white/5 rounded-lg hover:bg-gradient-to-r hover:from-sky-500/30 hover:to-purple-500/30 transition-all duration-200 group text-sm"
                  >
                    <span className="text-sky-400 group-hover:text-white transition-colors duration-200 text-base">
                      {social.icon}
                    </span>
                    <span className="text-gray-300 group-hover:text-white font-medium truncate">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}