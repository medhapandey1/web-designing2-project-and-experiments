export default function ScrollSection({ title, subtitle, children }) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 border-b border-gray-100">
      <h2 className="text-xl md:text-2xl font-bold text-zomato-dark mb-1">{title}</h2>
      {subtitle && <p className="text-sm text-gray-500 mb-5">{subtitle}</p>}
      <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2">{children}</div>
    </section>
  )
}
