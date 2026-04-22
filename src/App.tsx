// src/App.tsx
import Navbar from './components/Navbar'
import VideoBackground from './components/VideoBackground'
import HeroSection from './components/HeroSection'

export default function App() {
  return (
    // Outer container: relative, min-h-screen, overflow-hidden, white bg
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {/* z-0 — video layer */}
      <VideoBackground />

      {/* z-10 — navigation */}
      <Navbar />

      {/* z-10 — hero content */}
      <HeroSection />
    </div>
  )
}
