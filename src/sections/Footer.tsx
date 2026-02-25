import { useEffect, useState } from 'react';

interface FooterProps {
  isActive: boolean;
}

export default function Footer({ isActive }: FooterProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isActive) {
      setIsVisible(true);
    }
  }, [isActive]);

  return (
    <footer className="relative py-12 bg-primary border-t border-[#E8E4D9]">
      <div className="max-w-6xl mx-auto px-8">
        <div 
          className="flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.8s var(--ease-out-expo)',
          }}
        >
          {/* Logo */}
          <div className="font-display text-xl text-[#1A1A1A]">
            星澜
          </div>

          {/* Copyright */}
          <p className="text-sm text-[#8A8A8A]">
            © 2024 星澜. All rights reserved.
          </p>

          {/* Back to top */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm text-[#8A8A8A] hover:text-[#C9A962] transition-colors duration-300"
          >
            回到顶部
          </button>
        </div>
      </div>
    </footer>
  );
}
