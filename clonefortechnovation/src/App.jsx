import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RestaurantList from './components/RestaurantList'
import Collections from './components/Collections'
import TopChains from './components/TopChains'
import AppPromo from './components/AppPromo'
import Footer from './components/Footer'

export default function App() {
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState('delivery')
  const [location, setLocation] = useState('Ghaziabad')

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero
        query={query}
        setQuery={setQuery}
        mode={mode}
        setMode={setMode}
        location={location}
        setLocation={setLocation}
      />
      <RestaurantList query={query} mode={mode} location={location} />
      <Collections />
      <TopChains />
      <AppPromo />
      <Footer />
    </div>
  )
}
