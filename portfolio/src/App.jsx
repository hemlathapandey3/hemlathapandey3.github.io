import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-gray-200">
      {/* ── Global animated background ── */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Dot grid */}
        <div className="absolute inset-0 dot-grid opacity-100" />

        {/* Aurora orbs — slowly drift across the full page */}
        <div className="aurora-orb w-[700px] h-[700px] bg-neon-purple/18 -top-40 -left-40 animate-drift-1" />
        <div className="aurora-orb w-[600px] h-[600px] bg-neon-blue/12 -top-20 -right-40 animate-drift-2" />
        <div className="aurora-orb w-[500px] h-[500px] bg-neon-pink/10 top-[40%] -left-20 animate-drift-3" />
        <div className="aurora-orb w-[650px] h-[650px] bg-neon-purple/10 top-[60%] right-0 animate-drift-4" />
        <div className="aurora-orb w-[550px] h-[550px] bg-neon-blue/8 bottom-0 left-1/3 animate-drift-5" />
      </div>

      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <Hero />

        {/* Divider */}
        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent" />

        <About />

        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-neon-pink/40 to-transparent" />

        <Experience />

        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-neon-blue/40 to-transparent" />

        <Skills />

        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-neon-green/40 to-transparent" />

        <Projects />

        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-neon-green/40 to-transparent" />

        <Education />

        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent" />

        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
