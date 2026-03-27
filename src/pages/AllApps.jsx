import { useState, useEffect, useCallback } from 'react'
import apps from '../data/apps'
import AppCard from '../components/AppCard'
import LoadingSpinner from '../components/LoadingSpinner'

export default function AllApps() {
  const [query, setQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('default')
  const [displayed, setDisplayed] = useState(apps)
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    setSearching(true)
    const timer = setTimeout(() => {
     let result = apps.filter(a =>
  a.title.toLowerCase().includes(query.toLowerCase())
)
      if (sortOrder === 'high-low') result = [...result].sort((a, b) => b.downloads - a.downloads)
      if (sortOrder === 'low-high') result = [...result].sort((a, b) => a.downloads - b.downloads)
      setDisplayed(result)
      setSearching(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [query, sortOrder])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white mb-3">
          All <span className="gradient-text">Applications</span>
        </h1>
        <p className="text-gray-400 text-base max-w-xl mx-auto">
          Browse our complete collection. Search, sort, and find the perfect app.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 text-gray-400 text-sm font-body">
          <span className="w-2 h-2 rounded-full bg-brand-500" />
          <span>{apps.length} total apps</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search apps..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all"
            />
          </div>

          {/* Sort */}
          <select
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-500/50 cursor-pointer w-full sm:w-auto"
          >
            <option value="default" className="bg-dark-800">Default</option>
            <option value="high-low" className="bg-dark-800">Downloads: High → Low</option>
            <option value="low-high" className="bg-dark-800">Downloads: Low → High</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {searching ? (
        <LoadingSpinner />
      ) : displayed.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="text-5xl">🔍</div>
          <h3 className="font-display font-bold text-xl text-white">No App Found</h3>
          <p className="text-gray-400 text-sm">No results for "<span className="text-brand-400">{query}</span>"</p>
          <button
            onClick={() => setQuery('')}
            className="mt-2 px-4 py-2 rounded-lg bg-brand-500/10 text-brand-400 hover:bg-brand-500/20 text-sm transition-all"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-fade-in">
          {displayed.map(app => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  )
}