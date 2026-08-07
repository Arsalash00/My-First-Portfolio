import { motion } from 'framer-motion';
import { useState } from 'react';

type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  accent: string;
};

const projects: Project[] = [
  {
    title: 'Student Management System',
    subtitle: 'Academic Operations · Full-Stack',
    description:
      'A full-featured management platform for handling student records, attendance, grades, and course enrollments. Built with a focus on clean architecture and intuitive workflows.',
    tags: ['Database', 'CRUD', 'Auth', 'UI/UX'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.42A12 12 0 0 1 21 16.5V18l-9 5-9-5v-1.5A12 12 0 0 1 5.84 10.58L12 14z" />
      </svg>
    ),
    accent: 'from-[#d4af37] to-[#a67c52]',
  },
  {
    title: 'Sentiment Analysis Emoji Generator',
    subtitle: 'NLP · Machine Learning',
    description:
      'Analyzes text sentiment and generates expressive emoji combinations that reflect the emotional tone. Powered by modern NLP techniques for real-time insight.',
    tags: ['NLP', 'ML', 'Python', 'AI'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round" />
        <circle cx="9" cy="10" r="0.5" fill="currentColor" />
        <circle cx="15" cy="10" r="0.5" fill="currentColor" />
      </svg>
    ),
    accent: 'from-[#c8a27a] to-[#3e2723]',
  },
  {
    title: 'Story Time Summary Web App',
    subtitle: 'Content Summarization',
    description:
      'A web application that distills long-form stories into concise, meaningful summaries. Helps readers grasp the essence of any narrative in seconds.',
    tags: ['Web App', 'Summarization', 'NLP', 'UX'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h12a2 2 0 0 1 2 2v14l-4-2-4 2-4-2-2 2V6a2 2 0 0 1 2-2z" />
        <path d="M8 8h6M8 12h6M8 16h4" strokeLinecap="round" />
      </svg>
    ),
    accent: 'from-[#d4af37] to-[#5a3a2a]',
  },
  {
    title: 'Real-Time Face & Eye Detection',
    subtitle: 'Computer Vision',
    description:
      'A browser-based computer vision app that performs real-time face and eye detection using webcams. Leverages modern ML models for smooth, responsive performance.',
    tags: ['Computer Vision', 'ML', 'Webcam', 'Real-Time'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    accent: 'from-[#a67c52] to-[#d4af37]',
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#231410] via-[#1a0f0a] to-[#231410]" />

      {/* Floating decorative beans */}
      <div className="absolute top-20 left-10 text-6xl opacity-10 floating">☕</div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-10 floating-delay">☕</div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label mb-4">— Projects —</div>
          <h2 className="text-4xl md:text-6xl font-bold">
            Freshly <span className="italic-serif text-[#c8a27a]">Brewed</span> Work.
          </h2>
          <p className="mt-4 text-[#c8a27a]/70 max-w-xl mx-auto">
            Each project is a unique blend — carefully crafted, tested, and poured with intention.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="group relative glass rounded-sm overflow-hidden cursor-pointer"
            >
              {/* Top accent bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${p.accent}`} />

              <div className="p-8">
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`w-14 h-14 rounded-sm bg-gradient-to-br ${p.accent} flex items-center justify-center text-[#1a0f0a] transition-transform duration-500 ${
                      hovered === i ? 'rotate-6 scale-110' : ''
                    }`}
                  >
                    <div className="w-7 h-7">{p.icon}</div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] tracking-[0.3em] uppercase text-[#a67c52]">
                      Project {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="serif text-sm text-[#c8a27a] italic">{p.subtitle}</div>
                  </div>
                </div>

                <h3 className="serif text-2xl md:text-3xl font-bold text-[#f5e6d3] mb-3 group-hover:text-[#d4af37] transition-colors">
                  {p.title}
                </h3>

                <p className="text-[#c8a27a]/80 leading-relaxed mb-6">{p.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[10px] tracking-wider uppercase bg-[#3e2723]/60 text-[#c8a27a] border border-[#a67c52]/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="w-10 h-10 rounded-full border border-[#a67c52]/40 flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-[#1a0f0a] group-hover:border-[#d4af37] transition-all">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Hover glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500 pointer-events-none`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
