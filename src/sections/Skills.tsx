import { useEffect, useState } from 'react';

interface SkillsProps {
  isActive: boolean;
}

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  { name: 'Python', level: 95, category: '编程语言' },
  { name: 'C++', level: 80, category: '编程语言' },
  { name: 'JavaScript', level: 75, category: '编程语言' },
  { name: 'Go', level: 70, category: '编程语言' },
  { name: 'PyTorch', level: 90, category: '框架与库' },
  { name: 'TensorFlow', level: 85, category: '框架与库' },
  { name: 'Transformers', level: 88, category: '框架与库' },
  { name: 'OpenCV', level: 82, category: '框架与库' },
  { name: 'Docker', level: 85, category: '工具与平台' },
  { name: 'Kubernetes', level: 75, category: '工具与平台' },
  { name: 'AWS/GCP', level: 80, category: '工具与平台' },
  { name: 'MLOps', level: 78, category: '工具与平台' },
];

function SkillBar({ skill, index, isVisible }: { skill: Skill; index: number; isVisible: boolean }) {
  const [animatedLevel, setAnimatedLevel] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      const duration = 1200;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setAnimatedLevel(Math.floor(skill.level * easeOut));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, 300 + index * 50);

    return () => clearTimeout(timer);
  }, [isVisible, skill.level, index]);

  return (
    <div
      className="group"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.6s var(--ease-out-expo) ${200 + index * 50}ms`,
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-[#4A4A4A] group-hover:text-[#1A1A1A] transition-colors duration-300">
          {skill.name}
        </span>
        <span className="number-display text-sm text-[#C9A962]">{animatedLevel}%</span>
      </div>
      <div className="h-1 bg-[#E8E4D9] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#C9A962] to-[#D4BC7E] transition-all duration-300"
          style={{ 
            width: `${animatedLevel}%`,
            transitionTimingFunction: 'var(--ease-out-expo)',
          }}
        />
      </div>
    </div>
  );
}

export default function Skills({ isActive }: SkillsProps) {
  const isVisible = isActive;
  const categories = ['编程语言', '框架与库', '工具与平台'];

  return (
    <section className="section-fullscreen bg-secondary">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 opacity-30"
        style={{ 
          background: 'linear-gradient(to top, rgba(232, 228, 217, 0.4), transparent)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Header */}
          <div>
            {/* Label */}
            <div
              className="flex items-center gap-4 mb-8"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                transition: 'all 0.8s var(--ease-out-expo)',
              }}
            >
              <div className="w-16 h-px bg-[#D9D6CE]" />
              <span className="text-sm text-[#8A8A8A] tracking-widest uppercase">Skills</span>
            </div>

            {/* Title */}
            <h2
              className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] mb-6 leading-[1.15]"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s var(--ease-out-expo) 100ms',
              }}
            >
              技术栈
              <br />
              <span className="font-display-italic text-[#C9A962]">全栈能力</span>
            </h2>

            <p
              className="text-[#4A4A4A] leading-relaxed max-w-md"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s var(--ease-out-expo) 200ms',
              }}
            >
              从算法研究到工程落地的完整技术体系，持续学习最新技术，保持技术栈的先进性和竞争力。
            </p>

            {/* Decorative element */}
            <div 
              className="mt-12 hidden lg:block"
              style={{
                opacity: isVisible ? 1 : 0,
                transition: 'opacity 0.8s var(--ease-out-expo) 400ms',
              }}
            >
              <div className="w-24 h-24 border border-[#E8E4D9] rounded-full flex items-center justify-center">
                <div className="w-16 h-16 border border-[#C9A962]/30 rounded-full flex items-center justify-center">
                  <span className="number-display text-2xl text-[#C9A962]">12</span>
                </div>
              </div>
              <p className="text-sm text-[#8A8A8A] mt-4">核心技术</p>
            </div>
          </div>

          {/* Right Column - Skills */}
          <div className="space-y-10">
            {categories.map((category, catIndex) => (
              <div
                key={category}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.8s var(--ease-out-expo) ${300 + catIndex * 100}ms`,
                }}
              >
                <h3 className="text-sm text-[#8A8A8A] tracking-widest uppercase mb-5">{category}</h3>
                <div className="space-y-4">
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill, index) => (
                      <SkillBar
                        key={skill.name}
                        skill={skill}
                        index={catIndex * 4 + index}
                        isVisible={isVisible}
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
