import { useEffect, useState, useRef, useCallback } from 'react';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const SECTION_COUNT = 6;

function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrollTime = useRef(0);

  // Page load animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to section
  const scrollToSection = useCallback((index: number) => {
    if (isTransitioning || index < 0 || index >= SECTION_COUNT) return;
    
    setIsTransitioning(true);
    setCurrentSection(index);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  }, [isTransitioning]);

  // Wheel event handler
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      const now = Date.now();
      if (now - lastScrollTime.current < 1000) return;
      lastScrollTime.current = now;

      if (e.deltaY > 0) {
        scrollToSection(currentSection + 1);
      } else {
        scrollToSection(currentSection - 1);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning) return;
      
      switch (e.key) {
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault();
          scrollToSection(currentSection + 1);
          break;
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          scrollToSection(currentSection - 1);
          break;
        case 'Home':
          e.preventDefault();
          scrollToSection(0);
          break;
        case 'End':
          e.preventDefault();
          scrollToSection(SECTION_COUNT - 1);
          break;
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSection, isTransitioning, scrollToSection]);

  // Touch support
  useEffect(() => {
    let touchStartY = 0;
    const container = containerRef.current;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          scrollToSection(currentSection + 1);
        } else {
          scrollToSection(currentSection - 1);
        }
      }
    };

    if (container) {
      container.addEventListener('touchstart', handleTouchStart, { passive: true });
      container.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    return () => {
      if (container) {
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, [currentSection, scrollToSection]);

  const sections = [
    { component: Hero, id: 'hero' },
    { component: About, id: 'about' },
    { component: Projects, id: 'projects' },
    { component: Skills, id: 'skills' },
    { component: Experience, id: 'experience' },
    { component: Contact, id: 'contact' },
  ];

  return (
    <div ref={containerRef} className="relative h-screen w-screen overflow-hidden">
      {/* Page load overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-[#FDFCF8] flex items-center justify-center transition-all duration-700 ${
          isLoaded ? 'opacity-0 invisible pointer-events-none' : 'opacity-100 visible'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <div className="text-center">
          <div className="font-display text-4xl text-[#1A1A1A] mb-4">星澜</div>
          <div className="w-24 h-px bg-[#E8E4D9] mx-auto overflow-hidden">
            <div 
              className="h-full bg-[#C9A962]"
              style={{ animation: 'loading 1s ease-out forwards' }}
            />
          </div>
        </div>
        <style>{`
          @keyframes loading {
            from { transform: translateX(-100%); }
            to { transform: translateX(100%); }
          }
        `}</style>
      </div>

      {/* Navigation */}
      <Navigation 
        currentSection={currentSection} 
        sectionCount={SECTION_COUNT}
        onNavigate={scrollToSection}
      />

      {/* Sections Container */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          transform: `translateY(-${currentSection * 100}%)`,
          transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {sections.map(({ component: Component, id }, index) => (
          <div 
            key={id}
            className="absolute w-full h-full"
            style={{
              top: `${index * 100}%`,
            }}
          >
            <Component isActive={currentSection === index} />
          </div>
        ))}
      </div>

      {/* Footer - only show on last section */}
      <div 
        className="fixed bottom-0 left-0 right-0 z-40 transition-all duration-500"
        style={{
          opacity: currentSection === SECTION_COUNT - 1 ? 1 : 0,
          transform: currentSection === SECTION_COUNT - 1 ? 'translateY(0)' : 'translateY(100%)',
          pointerEvents: currentSection === SECTION_COUNT - 1 ? 'auto' : 'none',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <Footer isActive={currentSection === SECTION_COUNT - 1} />
      </div>
    </div>
  );
}

export default App;
