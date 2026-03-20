import { Link } from 'react-router-dom'

const FOOTER_LINKS = {
  Explore:  [
    { to: '/destinations', label: 'Destinations' },
    { to: '/packages',     label: 'Packages' },
    { to: '/planner',      label: 'AI Planner' },
  ],
  Company:  [
    { to: '/about',   label: 'About us' },
    { to: '/blog',    label: 'Travel blog' },
    { to: '/contact', label: 'Contact' },
  ],
  Support:  [
    { to: '/faq',     label: 'FAQ' },
    { to: '/privacy', label: 'Privacy policy' },
    { to: '/terms',   label: 'Terms of service' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-ocean-500 flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-bold">CJ</span>
              </div>
              <span className="font-display font-bold text-white text-lg">Ceylon Journey</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              AI-powered travel planning for the Pearl of the Indian Ocean.
              Explore Sri Lanka like never before.
            </p>
            <div className="flex gap-3">
              {['Instagram', 'Facebook', 'YouTube', 'TikTok'].map(s => (
                <div key={s} className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                  <span className="text-xs text-gray-400">{s[0]}</span>
                </div>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-medium text-white text-sm mb-4">{section}</h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            © {new Date().getFullYear()} Ceylon Journey. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs">
            {['English', '中文', 'Deutsch', 'Français'].map(lang => (
              <button key={lang} className="hover:text-white transition-colors">
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
