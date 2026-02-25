import { useState, useEffect, useCallback, useRef } from 'react';

interface UseFullPageScrollOptions {
  sectionCount: number;
  transitionDuration?: number;
}

export function useFullPageScroll({ sectionCount, transitionDuration = 800 }: UseFullPageScrollOptions) {
  const [currentSection, setCurrentSection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrollTime = useRef(0);

  const scrollToSection = useCallback((index: number) => {
    if (isTransitioning || index < 0 || index >= sectionCount) return;
    
    setIsTransitioning(true);
    setCurrentSection(index);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, transitionDuration);
  }, [isTransitioning, sectionCount, transitionDuration]);

  const nextSection = useCallback(() => {
    scrollToSection(currentSection + 1);
  }, [currentSection, scrollToSection]);

  const prevSection = useCallback(() => {
    scrollToSection(currentSection - 1);
  }, [currentSection, scrollToSection]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      const now = Date.now();
      if (now - lastScrollTime.current < transitionDuration + 200) return;
      lastScrollTime.current = now;

      if (e.deltaY > 0) {
        nextSection();
      } else {
        prevSection();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning) return;
      
      switch (e.key) {
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault();
          nextSection();
          break;
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prevSection();
          break;
        case 'Home':
          e.preventDefault();
          scrollToSection(0);
          break;
        case 'End':
          e.preventDefault();
          scrollToSection(sectionCount - 1);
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
  }, [isTransitioning, nextSection, prevSection, scrollToSection, sectionCount, transitionDuration]);

  // Touch support
  useEffect(() => {
    let touchStartY = 0;
    let touchEndY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextSection();
        } else {
          prevSection();
        }
      }
    };

    const container = containerRef.current;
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
  }, [nextSection, prevSection]);

  return {
    currentSection,
    isTransitioning,
    containerRef,
    scrollToSection,
    nextSection,
    prevSection,
  };
}
