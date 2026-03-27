export default function LoadingSpinner({ fullPage = false }) {
  if (fullPage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-dark-900/80 backdrop-blur-sm z-50">
        <div className="flex flex-col items-center gap-4">
          <div className="loader" />
          <p className="text-gray-400 text-sm animate-pulse">Loading...</p>
        </div>
      </div>
    )
  }
  return (
    <div className="flex items-center justify-center py-20">
      <div className="flex flex-col items-center gap-4">
        <div className="loader" />
        <p className="text-gray-400 text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  )
}