import ScrollSection from './ScrollSection'

const collections = [
  {
    title: 'Trending This Week',
    count: '12 Places',
    img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=500&q=60',
  },
  {
    title: "Newly Opened",
    count: '20 Places',
    img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=500&q=60',
  },
  {
    title: 'Great Breakfasts',
    count: '15 Places',
    img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=500&q=60',
  },
  {
    title: 'Late Night Bites',
    count: '18 Places',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=60',
  },
  {
    title: 'Best Rooftops',
    count: '9 Places',
    img: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=500&q=60',
  },
]

export default function Collections() {
  return (
    <ScrollSection
      title="Collections"
      subtitle="Explore curated lists of top restaurants, cafes, pubs, and bars in your city, based on trends"
    >
      {collections.map((c) => (
        <div
          key={c.title}
          className="relative shrink-0 w-64 h-80 rounded-xl overflow-hidden cursor-pointer group"
        >
          <img
            src={c.img}
            alt={c.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 p-4 text-white">
            <h3 className="font-bold text-lg leading-tight">{c.title}</h3>
            <p className="text-xs text-gray-200">{c.count}</p>
          </div>
        </div>
      ))}
    </ScrollSection>
  )
}
