import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center font-display font-bold text-white text-sm">H</div>
              <span className="font-display font-bold text-xl text-white">Hero<span className="text-brand-500">IO</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Discover the world's best apps in one place. Curated, reviewed, and ready to install.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/apps', 'All Apps'], ['/installation', 'My Installation']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-brand-400 text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stores */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">Download</h4>
            <div className="space-y-2">
              <a href="https://apps.apple.com" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-brand-500/10 transition-all text-sm text-gray-300 hover:text-white">
                🍎 App Store
              </a>
              <a href="https://play.google.com" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-brand-500/10 transition-all text-sm text-gray-300 hover:text-white">
                ▶️ Play Store
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-xs">© 2025 HeroIO. All rights reserved.</p>
          <p className="text-gray-500 text-xs">Built with ❤️ using React + Vite + Tailwind</p>
        </div>
      </div>
    </footer>
  )
}