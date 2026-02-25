import { useEffect, useState } from 'react';

interface HeroProps {
  isActive: boolean;
}

export default function Hero({ isActive }: HeroProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setIsLoaded(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  return (
    <section className="section-fullscreen bg-primary">
      {/* Subtle background pattern */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #E8E4D9 1px, transparent 0)`,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full opacity-40"
        style={{ 
          background: 'radial-gradient(circle, rgba(201, 169, 98, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 text-center">
        {/* Availability badge */}
        <div
          className="inline-flex items-center gap-3 mb-10"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s var(--ease-out-expo)',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm text-[#4A4A4A] tracking-wide">可接受新项目</span>
        </div>

        {/* Main title */}
        <h1
          className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-[#1A1A1A] mb-6 leading-[1.1]"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s var(--ease-out-expo) 100ms',
          }}
        >
          AI算法工程师
        </h1>

        {/* Subtitle with italic */}
        <p
          className="font-display-italic text-3xl sm:text-4xl lg:text-5xl text-[#C9A962] mb-10"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s var(--ease-out-expo) 200ms',
          }}
        >
          构建智能未来
        </p>

        {/* Description */}
        <p
          className="text-lg text-[#4A4A4A] max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s var(--ease-out-expo) 300ms',
          }}
        >
          专注于深度学习、自然语言处理与计算机视觉
          <br className="hidden sm:block" />
          将前沿AI技术转化为落地产品
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s var(--ease-out-expo) 400ms',
          }}
        >
          <button className="btn-primary relative z-10">
            <span className="relative z-10">查看项目</span>
          </button>
          <button className="btn-secondary">
            了解更多
          </button>
        </div>

        {/* Stats */}
        <div
          className="flex items-center justify-center gap-12 sm:gap-20 mt-20"
          style={{
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.8s var(--ease-out-expo) 500ms',
          }}
        >
          {[
            { value: '5+', label: '年经验' },
            { value: '50+', label: '项目交付' },
            { value: '10M', label: '用户影响' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="number-display text-3xl sm:text-4xl text-[#1A1A1A] mb-1">{stat.value}</div>
              <div className="text-sm text-[#8A8A8A] tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className="scroll-indicator"
        style={{
          opacity: isLoaded ? 0.6 : 0,
          transition: 'opacity 0.8s var(--ease-out-expo) 600ms',
        }}
      >
        <span className="text-xs text-[#8A8A8A] tracking-widest uppercase">Scroll</span>
      </div>

      {/* Corner decoration */}
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <div className="w-16 h-16 border border-[#E8E4D9] rounded-full flex items-center justify-center">
          <span className="font-display text-xs text-[#C9A962]">XL</span>
        </div>
      </div>
    </section>
  );
}
