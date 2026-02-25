import { useState, useEffect } from 'react';

interface NavigationProps {
  currentSection: number;
  sectionCount: number;
  onNavigate: (index: number) => void;
}

const sections = ['首页', '关于', '项目', '技能', '经历', '联系'];

export default function Navigation({ currentSection, sectionCount, onNavigate }: NavigationProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Progress dots - right side */}
      <nav 
        className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.8s var(--ease-out-expo)',
        }}
      >
        {Array.from({ length: sectionCount }).map((_, index) => (
          <button
            key={index}
            onClick={() => onNavigate(index)}
            className="group relative flex items-center justify-center"
            aria-label={`Go to section ${index + 1}`}
          >
            <span 
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                currentSection === index 
                  ? 'bg-[#C9A962] scale-125' 
                  : 'bg-[#D9D6CE] hover:bg-[#C9A962]/50'
              }`}
              style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
            />
            {/* Tooltip */}
            <span className="absolute right-6 px-3 py-1 text-xs text-[#4A4A4A] bg-white rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              {sections[index]}
            </span>
          </button>
        ))}
      </nav>

      {/* Top navigation */}
      <header 
        className="fixed top-0 left-0 right-0 z-50 px-8 py-6"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.8s var(--ease-out-expo)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => onNavigate(0)}
            className="font-display text-2xl text-[#1A1A1A] hover:text-[#C9A962] transition-colors duration-300"
          >
            星澜
          </button>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-8">
            {sections.slice(1, -1).map((name, index) => (
              <button
                key={name}
                onClick={() => onNavigate(index + 1)}
                className={`text-sm tracking-wide transition-colors duration-300 ${
                  currentSection === index + 1 
                    ? 'text-[#C9A962]' 
                    : 'text-[#4A4A4A] hover:text-[#1A1A1A]'
                }`}
              >
                {name}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <button 
            onClick={() => onNavigate(sectionCount - 1)}
            className="hidden md:block px-6 py-2.5 text-sm font-medium text-[#1A1A1A] border border-[#D9D6CE] rounded-full hover:border-[#C9A962] hover:text-[#C9A962] transition-all duration-300"
          >
            联系我
          </button>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
          >
            <div className="relative w-5 h-4">
              <span className={`absolute left-0 w-full h-0.5 bg-[#1A1A1A] transition-all duration-300 ${isMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-[#1A1A1A] transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute left-0 w-full h-0.5 bg-[#1A1A1A] transition-all duration-300 ${isMenuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'}`} />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div 
        className={`fixed inset-0 z-40 bg-[#FDFCF8] transition-all duration-500 md:hidden ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {sections.map((name, index) => (
            <button
              key={name}
              onClick={() => {
                onNavigate(index);
                setIsMenuOpen(false);
              }}
              className={`text-3xl font-display transition-colors duration-300 ${
                currentSection === index ? 'text-[#C9A962]' : 'text-[#1A1A1A]'
              }`}
              style={{
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s var(--ease-out-expo) ${index * 50}ms`,
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Section indicator - bottom left */}
      <div 
        className="fixed bottom-8 left-8 z-50 hidden lg:flex items-center gap-4"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.8s var(--ease-out-expo)',
        }}
      >
        <span className="number-display text-4xl text-[#C9A962]">
          0{currentSection + 1}
        </span>
        <div className="w-12 h-px bg-[#D9D6CE]" />
        <span className="text-sm text-[#8A8A8A]">
          0{sectionCount}
        </span>
      </div>
    </>
  );
}
