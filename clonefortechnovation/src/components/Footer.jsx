const columns = [
  {
    title: 'ABOUT ZOMATO',
    links: ['Who We Are', 'Blog', 'Work With Us', 'Investor Relations', 'Report Fraud', 'Contact Us'],
  },
  {
    title: 'ZOMATO FOR RESTAURANTS',
    links: ['Zomato For Business', 'Advertise'],
  },
  {
    title: 'LEARN MORE',
    links: ['Privacy', 'Security', 'Terms', 'Sitemap'],
  },
  {
    title: 'SOCIAL LINKS',
    links: ['Instagram', 'X (Twitter)', 'LinkedIn'],
  },
  {
    title: 'CONTACT',
    links: ['Ghaziabad, Uttar Pradesh', 'help@zomatoclone.example'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-xs font-bold text-gray-400 mb-4 tracking-wide">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-600 hover:text-zomato-red transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
        This is a UI clone built for educational purposes only and is not affiliated with Zomato Ltd.
      </div>
    </footer>
  )
}
