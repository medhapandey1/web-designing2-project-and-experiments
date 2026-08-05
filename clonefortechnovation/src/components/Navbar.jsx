import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const navLinks = [
  { label: 'Order Online', highlight: false },
  { label: 'Dining', highlight: false },
  { label: 'Zomato Live', highlight: 'new' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1 shrink-0">
          <span className="text-2xl font-extrabold text-zomato-red tracking-tight">
            zomato
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zomato-dark">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href="#"
              className="relative flex items-center gap-1 hover:text-zomato-red transition-colors"
            >
              {link.label}
              {link.highlight && (
                <span className="text-[10px] font-bold text-white bg-zomato-red px-1.5 py-0.5 rounded">
                  NEW
                </span>
              )}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#" className="text-zomato-dark hover:text-zomato-red transition-colors">
            Log in
          </a>
          <a
            href="#"
            className="bg-zomato-red text-white px-4 py-2 rounded-lg hover:bg-zomato-darkred transition-colors"
          >
            Sign up
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-2xl text-zomato-dark"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 px-4 pb-4 flex flex-col gap-4 pt-3">
          {navLinks.map((link) => (
            <a key={link.label} href="#" className="text-sm font-medium text-zomato-dark">
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2 border-t border-gray-100">
            <a href="#" className="text-sm font-medium py-2">Log in</a>
            <a
              href="#"
              className="bg-zomato-red text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Sign up
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
