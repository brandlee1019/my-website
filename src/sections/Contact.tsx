import { useState } from 'react';
import { Mail, Send, Github, Linkedin, Twitter } from 'lucide-react';

interface ContactProps {
  isActive: boolean;
}

const socialLinks = [
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
];

export default function Contact({ isActive }: ContactProps) {
  const isVisible = isActive;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="section-fullscreen bg-secondary">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30"
        style={{ 
          background: 'radial-gradient(ellipse at center, rgba(201, 169, 98, 0.15) 0%, transparent 60%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column */}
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
              <span className="text-sm text-[#8A8A8A] tracking-widest uppercase">Contact</span>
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
              有项目想法？
              <br />
              <span className="font-display-italic text-[#C9A962]">让我们一起创造</span>
            </h2>

            <p
              className="text-[#4A4A4A] mb-10 max-w-md"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s var(--ease-out-expo) 200ms',
              }}
            >
              无论是技术咨询、项目合作还是职业机会，都欢迎与我联系。
            </p>

            {/* Email */}
            <div
              className="flex items-center gap-4 mb-10"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s var(--ease-out-expo) 300ms',
              }}
            >
              <div className="w-12 h-12 rounded-full border border-[#E8E4D9] flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#C9A962]" />
              </div>
              <div>
                <div className="text-xs text-[#8A8A8A] mb-1">邮箱</div>
                <a href="mailto:contact@xinglan.com" className="text-[#1A1A1A] hover:text-[#C9A962] transition-colors duration-300">
                  contact@xinglan.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s var(--ease-out-expo) 400ms',
              }}
            >
              <div className="text-xs text-[#8A8A8A] mb-4 tracking-widest uppercase">关注我</div>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-11 h-11 rounded-full border border-[#E8E4D9] flex items-center justify-center text-[#8A8A8A] hover:text-[#C9A962] hover:border-[#C9A962] transition-all duration-300"
                    title={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s var(--ease-out-expo) 300ms',
            }}
          >
            <form onSubmit={handleSubmit} className="p-8 bg-white rounded-2xl border border-[#E8E4D9]">
              {/* Name */}
              <div className="mb-6">
                <label className="block text-xs text-[#8A8A8A] tracking-widest uppercase mb-2">姓名</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`w-full px-4 py-3 bg-[#F5F4EF] border rounded-xl text-[#1A1A1A] placeholder-[#8A8A8A] outline-none transition-all duration-300 ${
                    focusedField === 'name' ? 'border-[#C9A962]' : 'border-transparent'
                  }`}
                  placeholder="你的名字"
                />
              </div>

              {/* Email */}
              <div className="mb-6">
                <label className="block text-xs text-[#8A8A8A] tracking-widest uppercase mb-2">邮箱</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`w-full px-4 py-3 bg-[#F5F4EF] border rounded-xl text-[#1A1A1A] placeholder-[#8A8A8A] outline-none transition-all duration-300 ${
                    focusedField === 'email' ? 'border-[#C9A962]' : 'border-transparent'
                  }`}
                  placeholder="your@email.com"
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-xs text-[#8A8A8A] tracking-widest uppercase mb-2">消息</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  required
                  rows={4}
                  className={`w-full px-4 py-3 bg-[#F5F4EF] border rounded-xl text-[#1A1A1A] placeholder-[#8A8A8A] outline-none transition-all duration-300 resize-none ${
                    focusedField === 'message' ? 'border-[#C9A962]' : 'border-transparent'
                  }`}
                  placeholder="想说什么..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className={`w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                  isSubmitted
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gradient-to-r from-[#C9A962] to-[#B8944F] text-white hover:shadow-lg hover:shadow-[#C9A962]/25'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    发送中...
                  </>
                ) : isSubmitted ? (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    发送成功
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    发送消息
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
