import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { formatDownloads } from '../utils/format'

export default function Installation() {
  const [installed, setInstalled] = useLocalStorage('installed-apps', [])
  const navigate = useNavigate()

  const handleUninstall = (app) => {
    setInstalled(installed.filter(a => a.id !== app.id))
    toast.success(`${app.title} uninstalled.`, {
      icon: '🗑️',
      style: { background: '#1c1c28', color: '#fff', border: '1px solid rgba(255,255,255,0.08)' },
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white mb-3">
          My <span className="gradient-text">Installation</span>
        </h1>
        <p className="text-gray-400 text-base max-w-xl mx-auto">
          All your installed apps in one place. Manage and uninstall anytime.
        </p>
      </div>

      {installed.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-28 gap-5">
          <div className="text-6xl">📦</div>
          <h3 className="font-display font-bold text-2xl text-white">No Apps Installed</h3>
          <p className="text-gray-400 text-sm text-center max-w-xs">
            You haven't installed any apps yet. Browse our collection and install your favourites.
          </p>
          <button
            onClick={() => navigate('/apps')}
            className="mt-2 px-6 py-3 rounded-2xl bg-brand-500 text-white font-body font-bold hover:bg-brand-600 transition-colors"
          >
            Browse Apps
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-6 text-gray-400 text-sm">
            <span className="w-2 h-2 rounded-full bg-brand-500" />
            {installed.length} app{installed.length !== 1 ? 's' : ''} installed
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {installed.map(app => (
              <div key={app.id} className="glass rounded-2xl p-5 flex items-center gap-4 card-hover">
                <div
                  className="w-14 h-14 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center flex-shrink-0 cursor-pointer"
                  onClick={() => navigate(`/apps/${app.id}`)}
                >
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-12 h-12 object-contain"
                    onError={e => {
                      e.target.src = `https://ui-avatars.com/api/?name=${app.title}&background=f97316&color=fff`
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3
                    className="font-display font-semibold text-white text-sm leading-tight cursor-pointer hover:text-brand-400 transition-colors truncate"
                    onClick={() => navigate(`/apps/${app.id}`)}
                  >
                    {app.title}
                  </h3>
                  <p className="text-gray-500 text-xs mt-0.5 truncate">{app.companyName}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-yellow-400 text-xs">★ {app.ratingAvg}</span>
                    <span className="text-gray-600 text-xs">{formatDownloads(app.downloads)}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleUninstall(app)}
                  className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-semibold transition-all flex-shrink-0"
                >
                  Uninstall
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}