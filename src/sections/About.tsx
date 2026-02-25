import { useEffect, useState } from 'react';

interface AboutProps {
  isActive: boolean;
}

const skills = [
  '深度学习',
  '自然语言处理',
  '计算机视觉',
  '推荐系统',
  'MLOps',
  '大语言模型',
];

const highlights = [
  { value: '字节跳动', label: '高级AI工程师' },
  { value: '阿里巴巴', label: '算法工程师' },
  { value: '百度', label: '机器学习工程师' },
  { value: '顶会论文', label: '2篇发表' },
];

export default function About({ isActive }: AboutProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isActive) {
      setIsVisible(true);
    }
  }, [isActive]);

  return (
    <section className="section-fullscreen bg-secondary">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/3 h-full opacity-50"
        style={{ 
          background: 'linear-gradient(to right, rgba(232, 228, 217, 0.3), transparent)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column */}
          <div>
            {/* Section label */}
            <div
              className="flex items-center gap-4 mb-8"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                transition: 'all 0.8s var(--ease-out-expo)',
              }}
            >
              <div className="w-16 h-px bg-[#D9D6CE]" />
              <span className="text-sm text-[#8A8A8A] tracking-widest uppercase">About</span>
            </div>

            {/* Title */}
            <h2
              className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] mb-8 leading-[1.15]"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s var(--ease-out-expo) 100ms',
              }}
            >
              用代码构建未来
              <br />
              <span className="font-display-italic text-[#C9A962]">用AI创造价值</span>
            </h2>

            {/* Description */}
            <div
              className="space-y-4 text-[#4A4A4A] leading-relaxed mb-10"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s var(--ease-out-expo) 200ms',
              }}
            >
              <p>
                我是一名拥有5年经验的AI算法工程师，专注于计算机视觉、自然语言处理和推荐系统。曾服务于字节跳动、阿里巴巴、百度等头部科技企业，主导过多个千万级用户的AI产品落地。
              </p>
              <p>
                我相信技术的价值在于解决真实问题。每一个项目，我都从业务痛点出发，结合最新研究成果，打造高效、可扩展的解决方案。
              </p>
            </div>

            {/* Quote */}
            <div
              className="relative pl-6 border-l-2 border-[#C9A962]"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s var(--ease-out-expo) 300ms',
              }}
            >
              <p className="font-display-italic text-xl text-[#4A4A4A]">
                "技术不是目的，而是解决问题的手段。"
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Skills */}
            <div
              className="p-8 bg-white rounded-2xl border border-[#E8E4D9]"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s var(--ease-out-expo) 200ms',
              }}
            >
              <h3 className="text-sm text-[#8A8A8A] tracking-widest uppercase mb-6">专业领域</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span
                    key={skill}
                    className="tag hover:border-[#C9A962] hover:text-[#C9A962] transition-colors duration-300"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                      transition: `all 0.6s var(--ease-out-expo) ${300 + index * 50}ms`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div 
              className="grid grid-cols-2 gap-4"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s var(--ease-out-expo) 300ms',
              }}
            >
              {highlights.map((item, index) => (
                <div
                  key={item.label}
                  className="p-5 bg-white rounded-xl border border-[#E8E4D9] card-hover"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                    transition: `all 0.6s var(--ease-out-expo) ${400 + index * 50}ms`,
                  }}
                >
                  <div className="font-medium text-[#1A1A1A] mb-1">{item.value}</div>
                  <div className="text-sm text-[#8A8A8A]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative quote */}
      <div className="absolute bottom-20 right-20 hidden xl:block opacity-10">
        <span className="quote-mark">"</span>
      </div>
    </section>
  );
}
