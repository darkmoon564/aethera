// src/components/HeroSection.tsx

export default function HeroSection() {
  return (
    <section
      className="relative z-10 flex flex-col items-center justify-center text-center px-6 pb-40"
      style={{ paddingTop: 'calc(8rem - 75px)' }}
    >
      {/* Headline */}
      <h1
        className="animate-fade-rise max-w-7xl font-normal"
        style={{
          fontFamily: '"Instrument Serif", Georgia, serif',
          fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
          lineHeight: 0.95,
          letterSpacing: '-2.46px',
          color: '#000000',
        }}
      >
        Beyond{' '}
        <em style={{ color: '#6F6F6F', fontStyle: 'italic' }}>silence,</em>
        <br />
        we build{' '}
        <em style={{ color: '#6F6F6F', fontStyle: 'italic' }}>the eternal.</em>
      </h1>

      {/* Description */}
      <p
        className="animate-fade-rise-delay max-w-2xl mt-8 leading-relaxed"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 'clamp(1rem, 2vw, 1.125rem)',
          color: '#6F6F6F',
        }}
      >
        Building platforms for brilliant minds, fearless makers, and thoughtful souls.
        Through the noise, we craft digital havens for deep work and pure flows.
      </p>

      {/* CTA */}
      <button
        className="animate-fade-rise-delay-2 mt-12 rounded-full transition-transform duration-200 hover:scale-[1.03]"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '1rem',
          paddingTop: '1.25rem',
          paddingBottom: '1.25rem',
          paddingLeft: '3.5rem',
          paddingRight: '3.5rem',
          backgroundColor: '#000000',
          color: '#FFFFFF',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Begin Journey
      </button>
    </section>
  )
}
