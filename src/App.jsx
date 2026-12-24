import { useMemo, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import LearningLog from './components/LearningLog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CursorGlow from './components/CursorGlow';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedService, setSelectedService] = useState('');

  const sectionIds = useMemo(
    () => portfolioData.navLinks.map((link) => link.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  const handleRequestService = (serviceTitle) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F6F5F1] text-[#1C1B18] transition-colors duration-300 dark:bg-[#141413] dark:text-[#F2EFE9]">
      <ScrollProgress />
      <CursorGlow />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#C2410C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} theme={theme} toggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Services onRequestService={handleRequestService} />
        <Projects onRequestService={handleRequestService} />
        <Certifications />
        <Timeline />
        <Testimonials />
        <LearningLog />
        <Contact selectedService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}
