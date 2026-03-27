import { useNavigate, useRouteError } from 'react-router-dom'

export default function ErrorPage() {
  const error = useRouteError()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center px-4 text-center">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10">
        <p className="font-display font-extrabold text-8xl md:text-[160px] text-white/5 select-none leading-none">
          {error?.status || '404'}
        </p>
        <div className="-mt-8 md:-mt-16">
          <div className="text-5xl mb-4">🚀</div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-3">
            {error?.status === 404 ? 'Page Not Found' : 'Something Went Wrong'}
          </h1>
          <p className="text-gray-400 text-base max-w-md mx-auto mb-8">
            {error?.statusText || error?.message || "Looks like this page got lost in space."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 rounded-2xl bg-brand-500 text-white font-body font-bold hover:bg-brand-600 transition-colors"
            >
              Go Home
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 rounded-2xl bg-white/5 text-white font-body font-semibold hover:bg-white/10 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}