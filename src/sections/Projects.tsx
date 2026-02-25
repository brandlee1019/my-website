import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ProjectsProps {
  isActive: boolean;
}

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  year: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: '智能客服系统',
    subtitle: 'Enterprise AI Platform',
    description: '基于大语言模型的企业级智能客服解决方案，支持多轮对话和意图识别，服务千万级用户。',
    tags: ['NLP', 'LLM', '对话系统'],
    year: '2023',
  },
  {
    id: 2,
    title: '计算机视觉平台',
    subtitle: 'Industrial Vision',
    description: '工业质检视觉识别系统，采用深度学习算法，准确率达99.5%，大幅提升生产效率。',
    tags: ['CV', '深度学习', '边缘检测'],
    year: '2022',
  },
  {
    id: 3,
    title: '推荐引擎',
    subtitle: 'Recommendation System',
    description: '亿级用户个性化内容推荐算法，融合协同过滤与深度模型，CTR提升30%。',
    tags: ['推荐系统', '大数据', 'TensorFlow'],
    year: '2021',
  },
  {
    id: 4,
    title: '语音合成系统',
    subtitle: 'TTS Engine',
    description: '多语种神经网络语音合成引擎，采用最新声学模型，自然度达到真人水平。',
    tags: ['TTS', '语音AI', 'WaveNet'],
    year: '2020',
  },
];

function ProjectCard({ project, index, isVisible }: { project: Project; index: number; isVisible: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transition: `all 0.8s var(--ease-out-expo) ${200 + index * 100}ms`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={`relative p-8 bg-white rounded-2xl border border-[#E8E4D9] overflow-hidden transition-all duration-500 ${
          isHovered ? 'border-[#C9A962]/50 shadow-lg' : ''
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
      >
        {/* Year badge */}
        <div className="absolute top-6 right-6">
          <span className="number-display text-sm text-[#C9A962]">{project.year}</span>
        </div>

        {/* Content */}
        <div className="relative">
          {/* Subtitle */}
          <span className="text-xs text-[#8A8A8A] tracking-widest uppercase">{project.subtitle}</span>
          
          {/* Title */}
          <h3 className={`font-display text-2xl text-[#1A1A1A] mt-2 mb-4 transition-colors duration-300 ${
            isHovered ? 'text-[#C9A962]' : ''
          }`}>
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-[#4A4A4A] text-sm leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tags & Link */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="px-3 py-1 text-xs text-[#8A8A8A] bg-[#F5F4EF] rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <div 
              className={`w-10 h-10 rounded-full border border-[#E8E4D9] flex items-center justify-center transition-all duration-300 ${
                isHovered ? 'bg-[#C9A962] border-[#C9A962]' : ''
              }`}
            >
              <ArrowUpRight 
                className={`w-4 h-4 transition-colors duration-300 ${
                  isHovered ? 'text-white' : 'text-[#8A8A8A]'
                }`} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ isActive }: ProjectsProps) {
  const isVisible = isActive;

  return (
    <section className="section-fullscreen bg-primary">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-1/2 h-1/2 -translate-y-1/2 opacity-30"
        style={{ 
          background: 'radial-gradient(circle at center, rgba(201, 169, 98, 0.1) 0%, transparent 60%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-8 w-full">
        {/* Header */}
        <div className="mb-12">
          {/* Label */}
          <div
            className="flex items-center gap-4 mb-6"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
              transition: 'all 0.8s var(--ease-out-expo)',
            }}
          >
            <div className="w-16 h-px bg-[#D9D6CE]" />
            <span className="text-sm text-[#8A8A8A] tracking-widest uppercase">Projects</span>
          </div>

          {/* Title */}
          <h2
            className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s var(--ease-out-expo) 100ms',
            }}
          >
            精选作品
          </h2>
          <p
            className="text-[#4A4A4A] max-w-xl"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s var(--ease-out-expo) 200ms',
            }}
          >
            从概念到落地，参与并主导了多个千万级用户的AI产品
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
