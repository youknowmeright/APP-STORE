import { Link } from 'react-router-dom'
import apps from '../data/apps'
import AppCard from '../components/AppCard'
import { formatDownloads } from '../utils/format'

const totalDownloads = apps.reduce((acc, a) => acc + a.downloads, 0)
const totalReviews = apps.reduce((acc, a) => acc + a.reviews, 0)

export default function Home() {
  const topApps = apps.slice(0, 8)

  return (
    <div className="animate-fade-in">

      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-500/10 rounded-full blur-[100px]" />
          <div className="absolute top-20 left-10 w-2 h-2 bg-brand-400 rounded-full opacity-60" />
          <div className="absolute top-40 right-20 w-3 h-3 bg-brand-500 rounded-full opacity-40" />
          <div className="absolute bottom-10 left-1/4 w-1.5 h-1.5 bg-yellow-400 rounded-full opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-brand-400 text-xs font-body font-medium">Discover Amazing Apps</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
            Your Ultimate<br />
            <span className="gradient-text">App Discovery</span><br />
            Platform
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-body mb-10 leading-relaxed">
            Explore, discover, and install the best apps curated from across the globe. Reviews, ratings, and everything you need.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white text-dark-900 font-body font-bold hover:bg-gray-100 transition-all w-full sm:w-auto justify-center"
            >
              🍎 App Store
            </a>
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-brand-500 text-white font-body font-bold hover:bg-brand-600 transition-all w-full sm:w-auto justify-center"
            >
              ▶️ Play Store
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Apps', value: `${apps.length}+`, icon: '📱', desc: 'Curated applications' },
            { label: 'Total Downloads', value: formatDownloads(totalDownloads), icon: '⬇️', desc: 'Across all platforms' },
            { label: 'User Reviews', value: formatDownloads(totalReviews), icon: '⭐', desc: 'Verified reviews' },
          ].map(({ label, value, icon, desc }) => (
            <div key={label} className="glass rounded-2xl p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-500/15 flex items-center justify-center text-2xl flex-shrink-0">
                {icon}
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-white">{value}</p>
                <p className="font-body font-semibold text-sm text-gray-300">{label}</p>
                <p className="text-gray-500 text-xs">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Apps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white">Top Apps</h2>
            <p className="text-gray-400 text-sm mt-1">Most popular apps this month</p>
          </div>
          <Link
            to="/apps"
            className="flex items-center gap-1.5 text-brand-400 hover:text-brand-300 font-body font-semibold text-sm transition-colors group"
          >
            Show All <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {topApps.map(app => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>
    </div>
  )
}