import { useNavigate } from 'react-router-dom'
import { formatDownloads } from '../utils/format'

export default function AppCard({ app }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/apps/${app.id}`)}
      className="glass rounded-2xl p-4 cursor-pointer card-hover group"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
          <img
            src={app.image}
            alt={app.title}
            className="w-14 h-14 object-contain"
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${app.title}&background=f97316&color=fff`
            }}
          />
        </div>
        <div>
          <h3 className="font-display font-semibold text-white text-sm leading-tight">{app.title}</h3>
          <p className="text-gray-500 text-xs mt-0.5">{app.companyName}</p>
        </div>
        <div className="flex items-center justify-between w-full pt-2 border-t border-white/5">
          <div className="text-center">
            <p className="text-brand-400 font-bold text-xs">{formatDownloads(app.downloads)}</p>
            <p className="text-gray-500 text-xs">Downloads</p>
          </div>
          <div className="text-center">
            <p className="text-yellow-400 font-bold text-xs">★ {app.ratingAvg}</p>
            <p className="text-gray-500 text-xs">Rating</p>
          </div>
        </div>
      </div>
    </div>
  )
}