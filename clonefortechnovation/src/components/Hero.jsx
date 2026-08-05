import { useState, useRef, useEffect } from 'react'
import { FiMapPin, FiSearch, FiChevronDown } from 'react-icons/fi'

const cities = ['Ghaziabad', 'New Delhi', 'Noida', 'Gurugram', 'Mumbai', 'Bengaluru']

export default function Hero({ query, setQuery, mode, setMode, location, setLocation }) {
  const [cityMenuOpen, setCityMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setCityMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <section className="relative bg-zomato-dark overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=60"
        alt="Food spread background"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 text-center">
        <h1 className="text-white text-2xl sm:text-3xl md:text-5xl font-extrabold mb-5 sm:mb-6 leading-tight px-2">
          Discover the best food & drinks
        </h1>

        <div className="inline-flex bg-white/10 rounded-lg p-1 mb-5 sm:mb-6">
          {['delivery', 'dining'].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-5 py-2 text-sm font-semibold rounded-md transition-colors capitalize ${
                mode === m ? 'bg-white text-zomato-red' : 'text-white'
              }`}
            >
              {m === 'delivery' ? 'Order Online' : 'Dining'}
            </button>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg flex flex-col sm:flex-row overflow-visible relative">
          <div className="relative sm:w-2/5" ref={menuRef}>
            <button
              type="button"
              onClick={() => setCityMenuOpen((o) => !o)}
              className="w-full flex items-center gap-2 px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-200 text-left"
            >
              <FiMapPin className="text-zomato-red shrink-0" />
              <span className="flex-1 min-w-0 truncate text-sm text-zomato-dark">{location}</span>
              <FiChevronDown className="text-gray-400 shrink-0" />
            </button>
            {cityMenuOpen && (
              <ul className="absolute z-10 top-full left-0 w-full sm:w-56 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 max-h-56 overflow-y-auto text-left">
                {cities.map((city) => (
                  <li key={city}>
                    <button
                      type="button"
                      onClick={() => {
                        setLocation(city)
                        setCityMenuOpen(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        city === location ? 'text-zomato-red font-semibold' : 'text-zomato-dark'
                      }`}
                    >
                      {city}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex items-center gap-2 px-4 py-3 flex-1">
            <FiSearch className="text-gray-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for restaurant, cuisine or a dish"
              className="w-full min-w-0 outline-none text-sm text-zomato-dark placeholder-gray-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-gray-400 hover:text-zomato-red text-xs shrink-0"
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
