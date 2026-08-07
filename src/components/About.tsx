import { motion } from 'framer-motion';

export default function About() {
  const skills = [
    { name: 'Python', level: 88 },
    { name: 'Machine Learning', level: 82 },
    { name: 'Web Development', level: 85 },
    { name: 'Database Admin', level: 78 },
    { name: 'Data Analytics', level: 80 },
    { name: 'Business Analysis', level: 75 },
  ];

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0a] via-[#231410] to-[#1a0f0a]" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label mb-4">— About Me —</div>
          <h2 className="text-4xl md:text-6xl font-bold">
            A Blend of <span className="italic-serif text-[#c8a27a]">Curiosity</span>
            <br />& Code.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative glass p-8 rounded-sm">
              {/* Coffee cup SVG illustration */}
              <div className="relative aspect-square rounded-sm overflow-hidden bg-gradient-to-br from-[#3e2723] to-[#1a0f0a] flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-3/4 h-3/4">
                  <defs>
                    <linearGradient id="cupGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#fdf6ec" />
                      <stop offset="100%" stopColor="#c8a27a" />
                    </linearGradient>
                    <linearGradient id="coffeeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3e1a0f" />
                      <stop offset="100%" stopColor="#1a0f0a" />
                    </linearGradient>
                  </defs>

                  {/* Saucer */}
                  <ellipse cx="100" cy="160" rx="70" ry="10" fill="#a67c52" opacity="0.4" />
                  <ellipse cx="100" cy="158" rx="65" ry="8" fill="#c8a27a" />

                  {/* Cup body */}
                  <path
                    d="M 50 80 Q 50 150 100 150 Q 150 150 150 80 Z"
                    fill="url(#cupGrad)"
                  />

                  {/* Handle */}
                  <path
                    d="M 150 90 Q 180 95 180 120 Q 180 140 150 140"
                    fill="none"
                    stroke="#c8a27a"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  {/* Coffee liquid */}
                  <ellipse cx="100" cy="82" rx="48" ry="10" fill="url(#coffeeGrad)" />

                  {/* Steam */}
                  <path
                    d="M 85 70 Q 80 50 90 35 Q 100 20 90 5"
                    fill="none"
                    stroke="#f5e6d3"
                    strokeWidth="2"
                    opacity="0.4"
                    strokeLinecap="round"
                  >
                    <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3s" repeatCount="indefinite" />
                  </path>
                  <path
                    d="M 100 70 Q 95 55 105 40 Q 115 25 105 10"
                    fill="none"
                    stroke="#f5e6d3"
                    strokeWidth="2"
                    opacity="0.4"
                    strokeLinecap="round"
                  >
                    <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite" />
                  </path>
                  <path
                    d="M 115 70 Q 120 50 110 35 Q 100 20 110 5"
                    fill="none"
                    stroke="#f5e6d3"
                    strokeWidth="2"
                    opacity="0.4"
                    strokeLinecap="round"
                  >
                    <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3.5s" repeatCount="indefinite" />
                  </path>

                  {/* Gold rim */}
                  <ellipse cx="100" cy="80" rx="50" ry="6" fill="none" stroke="#d4af37" strokeWidth="1.5" />

                  {/* Coffee beans scattered */}
                  <ellipse cx="40" cy="170" rx="6" ry="4" fill="#3e1a0f" transform="rotate(30 40 170)" />
                  <ellipse cx="160" cy="175" rx="6" ry="4" fill="#3e1a0f" transform="rotate(-20 160 175)" />
                  <ellipse cx="30" cy="175" rx="5" ry="3" fill="#5a3a2a" transform="rotate(60 30 175)" />
                </svg>

                {/* Corner accents */}
                <div className="absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2 border-[#d4af37]/50" />
                <div className="absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2 border-[#d4af37]/50" />
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div>
                  <div className="serif text-2xl gold-text">Arslan Raees</div>
                  <div className="text-xs tracking-[0.2em] uppercase text-[#a67c52]">AI & Data Enthusiast</div>
                </div>
                <div className="text-right">
                  <div className="text-xs tracking-[0.2em] uppercase text-[#a67c52]">Location</div>
                  <div className="serif text-lg">Pakistan 🇵🇰</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio + Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#c8a27a]/90 leading-relaxed mb-4 text-lg">
              I'm a passionate <span className="text-[#f5e6d3]">AI & software developer</span> based in Pakistan,
              currently sharpening my craft through hands-on internships. My approach blends
              the patience of slow-brewed coffee with the intensity of a fresh espresso —
              every project gets the attention it deserves.
            </p>
            <p className="text-[#c8a27a]/80 leading-relaxed mb-8">
              From training machine learning models and performing sentiment analysis,
              to architecting databases and shipping full-stack web apps — I thrive where
              data meets design.
            </p>

            {/* Skills bars */}
            <div className="space-y-4">
              {skills.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="tracking-wider text-[#f5e6d3]">{s.name}</span>
                    <span className="text-[#a67c52]">{s.level}%</span>
                  </div>
                  <div className="h-1 bg-[#3e2723]/60 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-[#d4af37] via-[#c8a27a] to-[#a67c52]"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
