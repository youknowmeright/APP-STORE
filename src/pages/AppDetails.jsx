import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import apps from '../data/apps'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { formatDownloads, formatReviews } from '../utils/format'

export default function AppDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const app = apps.find(a => a.id === Number(id))
  const [installed, setInstalled] = useLocalStorage('installed-apps', [])

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-4 text-center">
        <div className="text-6xl">📭</div>
        <h2 className="font-display font-bold text-2xl text-white">App Not Found</h2>
        <p className="text-gray-400">The app you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/apps')}
          className="px-5 py-2.5 rounded-xl bg-brand-500 text-white font-body font-semibold hover:bg-brand-600 transition-colors"
        >
          Browse All Apps
        </button>
      </div>
    )
  }

  const isInstalled = installed.some(a => a.id === app.id)

  const handleInstall = () => {
    if (!isInstalled) {
      setInstalled([...installed, app])
      toast.success(`${app.title} installed! 🎉`, {
        style: { background: '#1c1c28', color: '#fff', border: '1px solid rgba(249,115,22,0.3)' },
        iconTheme: { primary: '#f97316', secondary: '#fff' },
      })
    }
  }

  const totalRatingCount = app.ratings.reduce((acc, r) => acc + r.count, 0)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">

      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 text-sm transition-colors group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span> Back
      </button>

      {/* App Info */}
      <div className="glass rounded-3xl p-6 md:p-10 mb-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">

          {/* Image */}
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-3xl overflow-hidden bg-white/5 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
            <img
              src={app.image}
              alt={app.title}
              className="w-24 h-24 md:w-28 md:h-28 object-contain"
              onError={e => {
                e.target.src = `https://ui-avatars.com/api/?name=${app.title}&background=f97316&color=fff&size=128`
              }}
            />
          </div>

          {/* Details */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-brand-400 text-xs font-medium uppercase tracking-wider mb-1">{app.companyName}</p>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-3">{app.title}</h1>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-6 text-sm">
              <span className="text-yellow-400 font-bold">★ {app.ratingAvg}<span className="text-gray-500 font-normal"> / 5</span></span>
              <span className="text-white font-bold">{formatDownloads(app.downloads)}<span className="text-gray-500 font-normal ml-1">Downloads</span></span>
              <span className="text-white font-bold">{formatReviews(app.reviews)}<span className="text-gray-500 font-normal ml-1">Reviews</span></span>
              <span className="text-white font-bold">{app.size} MB<span className="text-gray-500 font-normal ml-1">Size</span></span>
            </div>

            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className={`px-8 py-3 rounded-2xl font-body font-bold text-sm transition-all ${
                isInstalled
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  : 'bg-brand-500 hover:bg-brand-600 text-white hover:scale-105'
              }`}
            >
              {isInstalled ? '✓ Installed' : '⬇ Install'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

        {/* Chart */}
        <div className="glass rounded-3xl p-6 md:p-8">
          <h2 className="font-display font-bold text-xl text-white mb-6">Review Breakdown</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={app.ratings} layout="vertical" margin={{ left: 10, right: 20 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} width={50} />
              <Tooltip
                contentStyle={{ background: '#1c1c28', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#fff' }}
                formatter={v => [v.toLocaleString(), 'Reviews']}
              />
              <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                {app.ratings.map((_, i) => (
                  <Cell key={i} fill={`rgba(249,115,22,${0.3 + i * 0.15})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-4 space-y-2">
            {[...app.ratings].reverse().map(r => (
              <div key={r.name} className="flex items-center gap-3 text-xs">
                <span className="text-gray-400 w-10 shrink-0">{r.name}</span>
                <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand-500"
                    style={{ width: `${(r.count / totalRatingCount) * 100}%` }}
                  />
                </div>
                <span className="text-gray-500 w-14 text-right">{(r.count / totalRatingCount * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="glass rounded-3xl p-6 md:p-8">
          <h2 className="font-display font-bold text-xl text-white mb-4">About {app.title}</h2>
          <p className="text-gray-300 leading-relaxed text-sm">{app.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              { label: 'Developer', value: app.companyName },
              { label: 'App Size', value: `${app.size} MB` },
              { label: 'Downloads', value: formatDownloads(app.downloads) },
              { label: 'Rating', value: `${app.ratingAvg} / 5` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/3 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">{label}</p>
                <p className="text-white font-semibold text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}