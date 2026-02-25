import { useState } from 'react';

interface ExperienceProps {
  isActive: boolean;
}

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string[];
  isCurrent?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    title: '高级AI工程师',
    company: '字节跳动',
    period: '2022 — 至今',
    description: [
      '负责推荐算法优化，日活用户提升15%',
      '主导多模态内容理解项目',
      '带领5人算法团队完成核心项目交付',
    ],
    isCurrent: true,
  },
  {
    id: 2,
    title: '算法工程师',
    company: '阿里巴巴',
    period: '2020 — 2022',
    description: [
      '开发智能客服系统，服务千万级用户',
      '获得内部技术创新奖',
      '优化NLP模型推理性能，延迟降低40%',
    ],
  },
  {
    id: 3,
    title: '机器学习工程师',
    company: '百度',
    period: '2019 — 2020',
    description: [
      '参与PaddlePaddle框架开发',
      '发表顶会论文2篇',
      '构建分布式训练平台',
    ],
  },
];

export default function Experience({ isActive }: ExperienceProps) {
  const isVisible = isActive;
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="section-fullscreen bg-primary">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-40"
        style={{ 
          background: 'linear-gradient(to left, rgba(232, 228, 217, 0.3), transparent)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-8 w-full">
        {/* Header */}
        <div className="mb-16">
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
            <span className="text-sm text-[#8A8A8A] tracking-widest uppercase">Experience</span>
          </div>

          {/* Title */}
          <h2
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A]"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s var(--ease-out-expo) 100ms',
            }}
          >
            工作经历
          </h2>
        </div>

        {/* Experience List */}
        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className="relative"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s var(--ease-out-expo) ${200 + index * 100}ms`,
              }}
              onMouseEnter={() => setHoveredId(exp.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Divider */}
              {index > 0 && (
                <div className="absolute top-0 left-0 right-0 h-px bg-[#E8E4D9]" />
              )}

              <div 
                className={`py-8 transition-all duration-500 ${
                  hoveredId === exp.id ? 'bg-white/50' : ''
                }`}
                style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
              >
                <div className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-12">
                  {/* Left - Period */}
                  <div>
                    <span className="number-display text-sm text-[#8A8A8A]">{exp.period}</span>
                  </div>

                  {/* Right - Content */}
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className={`font-display text-2xl transition-colors duration-300 ${
                        hoveredId === exp.id ? 'text-[#C9A962]' : 'text-[#1A1A1A]'
                      }`}>
                        {exp.company}
                      </h3>
                      {exp.isCurrent && (
                        <span className="px-3 py-1 text-xs text-[#C9A962] bg-[#C9A962]/10 rounded-full border border-[#C9A962]/20">
                          在职
                        </span>
                      )}
                    </div>
                    
                    <p className="text-[#4A4A4A] mb-4">{exp.title}</p>
                    
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-sm text-[#8A8A8A] flex items-start gap-3">
                          <span className="w-1 h-1 rounded-full bg-[#C9A962] mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decoration */}
        <div 
          className="mt-12 flex items-center gap-4"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.8s var(--ease-out-expo) 600ms',
          }}
        >
          <div className="flex-1 h-px bg-[#E8E4D9]" />
          <span className="text-sm text-[#8A8A8A]">持续成长中</span>
          <div className="flex-1 h-px bg-[#E8E4D9]" />
        </div>
      </div>
    </section>
  );
}
