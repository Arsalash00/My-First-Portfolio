import { motion } from 'framer-motion';

export default function Experience() {
  const experiences = [
    {
      role: 'AI Intern',
      company: 'NRTC Pakistan',
      duration: '6 Weeks',
      type: 'Internship',
      description:
        'Worked on machine learning workflows, data preprocessing, and model training pipelines. Collaborated on research-grade AI tasks while learning real-world industry practices.',
      tags: ['Machine Learning', 'Python', 'Data Processing', 'AI Research'],
    },
    {
      role: 'Database Administrator',
      company: 'Business Analytics',
      duration: '2 Weeks',
      type: 'Internship',
      description:
        'Focused on database design, SQL optimization, and business analytics. Gained hands-on experience managing structured data for analytical insights and reporting.',
      tags: ['SQL', 'Database Design', 'Analytics', 'Reporting'],
    },
  ];

  return (
    <section id="experience" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0a] to-[#231410]" />

      {/* Decorative coffee ring */}
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full border border-[#a67c52]/10" />
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full border border-[#a67c52]/10" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label mb-4">— Experience —</div>
          <h2 className="text-4xl md:text-6xl font-bold">
            The <span className="italic-serif text-[#c8a27a]">Brewing</span> Years.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#a67c52]/40 to-transparent md:-translate-x-1/2" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`relative flex md:items-center mb-12 md:mb-16 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 top-6 md:top-1/2 w-4 h-4 rounded-full bg-[#d4af37] md:-translate-x-1/2 md:-translate-y-1/2 ring-4 ring-[#1a0f0a]">
                <div className="absolute inset-0 rounded-full bg-[#d4af37] animate-ping opacity-30" />
              </div>

              <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="glass p-6 md:p-8 rounded-sm hover:scale-[1.02] transition-transform duration-500">
                  <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
                    <div>
                      <div className="text-xs tracking-[0.3em] uppercase text-[#d4af37] mb-1">
                        {exp.type} · {exp.duration}
                      </div>
                      <h3 className="serif text-2xl md:text-3xl font-bold text-[#f5e6d3]">
                        {exp.role}
                      </h3>
                      <div className="italic-serif text-lg text-[#c8a27a] mt-1">{exp.company}</div>
                    </div>
                    {/* Coffee cup icon */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3e2723] to-[#1a0f0a] border border-[#a67c52]/30 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M5 10h11v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6z" />
                        <path d="M16 12h1.5a2.5 2.5 0 0 1 0 5H16" />
                        <path d="M7 6c.5 1 .5 2 0 3M11 6c.5 1 .5 2 0 3" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>

                  <p className="text-[#c8a27a]/90 leading-relaxed mb-5">{exp.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs tracking-wider uppercase bg-[#3e2723]/50 text-[#c8a27a] border border-[#a67c52]/20 hover:border-[#d4af37]/50 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
