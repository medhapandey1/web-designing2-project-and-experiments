import ScrollSection from './ScrollSection'

const chains = [
  { name: 'Domino\'s Pizza', cuisine: 'Pizzas, Fast Food', rating: 4.2, img: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=400&q=60' },
  { name: 'McDonald\'s', cuisine: 'Burgers, Fast Food', rating: 4.3, img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=400&q=60' },
  { name: 'KFC', cuisine: 'Fried Chicken', rating: 4.1, img: 'https://images.unsplash.com/photo-1626082927389-6cd097cee6a6?auto=format&fit=crop&w=400&q=60' },
  { name: 'Wow! Momo', cuisine: 'Tibetan, Chinese', rating: 4.0, img: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=400&q=60' },
  { name: 'Baskin Robbins', cuisine: 'Ice Cream, Desserts', rating: 4.4, img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=400&q=60' },
  { name: 'Subway', cuisine: 'Healthy Food, Salads', rating: 4.2, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=60' },
]

export default function TopChains() {
  return (
    <ScrollSection title="Top restaurant chains in Ghaziabad" subtitle="Explore some of the most popular restaurant chains near you">
      {chains.map((c) => (
        <div key={c.name} className="shrink-0 w-56 cursor-pointer group">
          <div className="w-full h-40 rounded-xl overflow-hidden mb-3">
            <img
              src={c.img}
              alt={c.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <h3 className="font-semibold text-sm text-zomato-dark truncate">{c.name}</h3>
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            <span className="bg-green-700 text-white px-1.5 py-0.5 rounded font-semibold">
              {c.rating} ★
            </span>
            <span className="truncate">{c.cuisine}</span>
          </div>
        </div>
      ))}
    </ScrollSection>
  )
}
