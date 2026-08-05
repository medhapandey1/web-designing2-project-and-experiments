import { useMemo, useState } from 'react'
import { FiHeart, FiClock } from 'react-icons/fi'
import restaurants from '../data/restaurants'
import useFavorites from '../hooks/useFavorites'

const sortOptions = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'rating', label: 'Rating: High to Low' },
  { value: 'cost-low', label: 'Cost: Low to High' },
  { value: 'cost-high', label: 'Cost: High to Low' },
]

export default function RestaurantList({ query, mode, location }) {
  const { favorites, toggleFavorite } = useFavorites()
  const [activeCuisines, setActiveCuisines] = useState([])
  const [sortBy, setSortBy] = useState('relevance')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const allCuisines = useMemo(
    () => [...new Set(restaurants.flatMap((r) => r.cuisines))].sort(),
    []
  )

  const toggleCuisine = (cuisine) => {
    setActiveCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    )
  }

  const filtered = useMemo(() => {
    let list = restaurants.filter((r) => r.modes.includes(mode))

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisines.some((c) => c.toLowerCase().includes(q))
      )
    }

    if (activeCuisines.length > 0) {
      list = list.filter((r) => r.cuisines.some((c) => activeCuisines.includes(c)))
    }

    if (onlyFavorites) {
      list = list.filter((r) => favorites.has(r.id))
    }

    const sorted = [...list]
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    if (sortBy === 'cost-low') sorted.sort((a, b) => a.costForTwo - b.costForTwo)
    if (sortBy === 'cost-high') sorted.sort((a, b) => b.costForTwo - a.costForTwo)

    return sorted
  }, [query, mode, activeCuisines, onlyFavorites, favorites, sortBy])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10">
      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-zomato-dark mb-1">
        {mode === 'delivery' ? 'Restaurants with online delivery' : 'Restaurants for dining out'} in {location}
      </h2>
      <p className="text-xs sm:text-sm text-gray-500 mb-5">
        {filtered.length} {filtered.length === 1 ? 'result' : 'results'} found
      </p>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button
          onClick={() => setOnlyFavorites((v) => !v)}
          className={`flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full border transition-colors ${
            onlyFavorites
              ? 'bg-zomato-red text-white border-zomato-red'
              : 'bg-white text-zomato-dark border-gray-300 hover:border-zomato-red'
          }`}
        >
          <FiHeart className={onlyFavorites ? 'fill-white' : ''} />
          Favorites
        </button>

        {allCuisines.map((cuisine) => (
          <button
            key={cuisine}
            onClick={() => toggleCuisine(cuisine)}
            className={`text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full border transition-colors ${
              activeCuisines.includes(cuisine)
                ? 'bg-zomato-red text-white border-zomato-red'
                : 'bg-white text-zomato-dark border-gray-300 hover:border-zomato-red'
            }`}
          >
            {cuisine}
          </button>
        ))}

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="ml-auto text-xs sm:text-sm font-medium border border-gray-300 rounded-full px-3 py-1.5 outline-none text-zomato-dark bg-white"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Sort: {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-sm">No restaurants match your filters.</p>
          <button
            onClick={() => {
              setActiveCuisines([])
              setOnlyFavorites(false)
            }}
            className="mt-3 text-sm font-semibold text-zomato-red hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((r) => (
            <div
              key={r.id}
              className="rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="relative h-40 sm:h-44">
                <img
                  src={r.img}
                  alt={r.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorite(r.id)
                  }}
                  aria-label={favorites.has(r.id) ? 'Remove from favorites' : 'Add to favorites'}
                  className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow hover:scale-110 transition-transform"
                >
                  <FiHeart
                    className={favorites.has(r.id) ? 'text-zomato-red fill-zomato-red' : 'text-gray-500'}
                  />
                </button>
              </div>
              <div className="p-3.5 sm:p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm sm:text-base text-zomato-dark truncate">
                    {r.name}
                  </h3>
                  <span className="shrink-0 bg-green-700 text-white text-xs px-1.5 py-0.5 rounded font-semibold">
                    {r.rating} ★
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 truncate mt-1">
                  {r.cuisines.join(', ')}
                </p>
                <div className="flex items-center justify-between mt-2 text-xs sm:text-sm text-gray-500">
                  <span>₹{r.costForTwo} for two</span>
                  <span className="flex items-center gap-1">
                    <FiClock className="text-gray-400" /> {r.deliveryTime} mins
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}