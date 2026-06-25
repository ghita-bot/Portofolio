export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ]

  const services = [
    'Web Development',
    'Frontend Design',
    'React Applications',
    'UI/UX Design'
  ]

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © {currentYear} M Ulin Nuha. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-purple-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors duration-200">
                Cookies
              </a>
            </div>
          </div>
        </div>
     
}