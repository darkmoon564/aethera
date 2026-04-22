// src/components/Navbar.tsx

const NAV_LINKS = [
  { label: 'Home', href: '#', active: true },
  { label: 'Studio', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Journal', href: '#' },
  { label: 'Reach Us', href: '#' },
]

export default function Navbar() {
  return (
    <nav className="relative z-10">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-6">
        {/* Logo */}
        <a
          href="#"
          className="text-3xl tracking-tight no-underline"
          style={{ fontFamily: '"Instrument Serif", Georgia, serif', color: '#000000' }}
        >
          Aethera<sup style={{ fontSize: '0.55em', fontFamily: 'Inter, sans-serif' }}>®</sup>
        </a>

        {/* Menu items */}
        <ul className="hidden sm:flex items-center gap-8 list-none">
          {NAV_LINKS.map(({ label, href, active }) => (
            <li key={label}>
              <a
                href={href}
                className="text-sm transition-colors duration-200 no-underline hover:opacity-80"
                style={{ color: active ? '#000000' : '#6F6F6F', fontFamily: 'Inter, sans-serif' }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#"
          className="text-sm no-underline rounded-full px-6 py-2.5 transition-transform duration-200 hover:scale-[1.03]"
          style={{
            fontFamily: 'Inter, sans-serif',
            backgroundColor: '#000000',
            color: '#FFFFFF',
          }}
        >
          Begin Journey
        </a>
      </div>
    </nav>
  )
}
