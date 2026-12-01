import { useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar, Hero, TechBand } from './components/blue/Top';
import { AboutCertificates } from './components/blue/FanFlow';
import { Education, Footer } from './components/blue/Sections';
import { Skills } from './components/blue/Skills';
import { Projects } from './components/blue/Projects';
import { Contact } from './components/blue/Contact';
import './App.css';
import './portfolio.css';

function App() {
  // ── Lenis smooth scroll ──
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    window.__lenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return (
    <div className="pf-root">
      <Navbar />
      <main>
        <Hero />
        <TechBand />
        <AboutCertificates />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
