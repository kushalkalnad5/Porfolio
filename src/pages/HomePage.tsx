import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { Hero } from '../components/Hero';
import { SelectedWork } from '../components/SelectedWork';
import { About } from '../components/About';
import { Experience } from '../components/Experience';
import { Skills } from '../components/Skills';
import { Contact } from '../components/Contact';

export function HomePage() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const target = document.getElementById(state.scrollTo);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
        }, 60);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location, shouldReduceMotion]);

  return (
    <main>
      <Hero />
      <SelectedWork />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
