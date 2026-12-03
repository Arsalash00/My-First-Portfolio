import { motion } from 'framer-motion';

type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  accent: string;
  url: string;
  linkLabel: string;
};

const githubProfile = 'https://github.com/Arsalash00';

const projects: Project[] = [
  {
    title: 'Student Management System',
    subtitle: 'Academic Operations · Full-Stack',
    description:
      'A full-featured management platform for handling student records, attendance, grades, and course enrollments. Built with a focus on clean architecture and intuitive workflows.',
    tags: ['Database', 'CRUD', 'Auth', 'UI/UX'],
    icon: <span aria-hidden="true">🎓</span>,
    accent: 'from-[#d4af37] to-[#a67c52]',
    url: githubProfile,
    linkLabel: 'Explore GitHub',
  },
  {
    title: 'Sentiment Analysis Emoji Generator',
    subtitle: 'NLP · Machine Learning',
    description:
      'Analyzes text sentiment and generates expressive emoji combinations that reflect the emotional tone. Includes review analysis, CSV batch processing, and sentiment insights.',
    tags: ['NLP', 'ML', 'React', 'TypeScript'],
    icon: <span aria-hidden="true">😊</span>,
    accent: 'from-[#c8a27a] to-[#3e2723]',
    url: 'https://github.com/Arsalash00/sentiment-analysis-emoji-generator',
    linkLabel: 'View Repository',
  },
  {
    title: 'Story Time Summary Web App',
    subtitle: 'Content Summarization',
    description:
      'A web application that distills long-form stories into concise, meaningful summaries. Helps readers grasp the essence of any narrative in seconds.',
    tags: ['Web App', 'Summarization', 'NLP', 'UX'],
    icon: <span aria-hidden="true">📖</span>,
    accent: 'from-[#d4af37] to-[#5a3a2a]',
    url: githubProfile,
    linkLabel: 'Explore GitHub',
  },
  {
    title: 'Real-Time Face & Eye Detection',
    subtitle: 'Computer Vision',
    description:
      'A browser-based computer vision app that performs real-time face and eye detection using webcams. Leverages modern ML models for smooth, responsive performance.',
    tags: ['Computer Vision', 'ML', 'Webcam', 'Real-Time'],
    icon: <span aria-hidden="true">👁️</span>,
    accent: 'from-[#a67c52] to-[#d4af37]',
    url: githubProfile,
    linkLabel: 'Explore GitHub',
  },
  {
    title: 'Weather Data Analysis',
    subtitle: 'Data Visualization · Weather',
    description:
      'A weather dashboard with live conditions and 30-day history, city search, charts, sortable data, CSV export, and side-by-side city comparisons.',
    tags: ['React', 'TypeScript', 'Charts', 'API'],
    icon: <span aria-hidden="true">🌦️</span>,
    accent: 'from-[#d4af37] to-[#5a3a2a]',
    url: 'https://github.com/Arsalash00/weather-data-analysis',
    linkLabel: 'View Repository',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#231410] via-[#1a0f0a] to-[#231410]" />

      <div className="absolute top-20 left-10 text-6xl opacity-10 floating" aria-hidden="true">☕</div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-10 floating-delay" aria-hidden="true">☕</div>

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
            Explore my projects — click a card to view its GitHub repository or profile.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${p.title} on GitHub in a new tab`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative block glass rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_12px_40px_rgba(212,175,55,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${p.accent}`} />

              <div className="p-8">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.accent} flex items-center justify-center text-3xl text-[#1a0f0a] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                    {p.icon}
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

                <div className="flex items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[10px] tracking-wider uppercase bg-[#3e2723]/60 text-[#c8a27a] border border-[#a67c52]/20 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="shrink-0 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#d4af37]">
                    {p.linkLabel}
                    <span className="w-9 h-9 rounded-full border border-[#a67c52]/40 flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-[#1a0f0a] group-hover:border-[#d4af37] transition-all" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                        <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </span>
                </div>
              </div>

              <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500 pointer-events-none`} />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
