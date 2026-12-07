import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Hero } from '@/components/sections/Hero/Hero';
import { About } from '@/components/sections/About/About';
import { Skills } from '@/components/sections/Skills/Skills';
import { Experience } from '@/components/sections/Experience/Experience';
import { Projects } from '@/components/sections/Projects/Projects';
import { Publications } from '@/components/sections/Publications/Publications';
import { Testimonials } from '@/components/sections/Testimonials/Testimonials';
import { Contact } from '@/components/sections/Contact/Contact';
import { useActiveSection } from '@/hooks/useActiveSection';

export function App() {
  const activeSection = useActiveSection();

  return (
    <>
      <ScrollProgress />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Publications />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}

export default App;
