import { motion } from 'framer-motion';
import Scene3D from './Scene3D';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0f0a] via-[#2a1810] to-[#1a0f0a] -z-20" />
      <div className="absolute inset-0 coffee-noise -z-10" />

      {/* Radial glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#a67c52]/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl -z-10" />

      <Scene3D />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-8 items-center">
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#a67c52]/40 rounded-full mb-6 text-xs tracking-[0.3em] uppercase text-[#c8a27a]"
          >
            <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
            Available for Work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6"
          >
            Brewing
            <br />
            <span className="italic-serif text-[#c8a27a]">Ideas</span>,
            <br />
            <span className="gold-text">Coding</span> Dreams.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[#c8a27a]/80 text-lg max-w-md mx-auto md:mx-0 mb-8 leading-relaxed"
          >
            Hi, I'm <span className="text-[#f5e6d3] font-medium">Arslan Raees</span> — a
            developer crafting digital experiences with the warmth of espresso
            and the precision of a pour-over.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4 justify-center md:justify-start"
          >
            <a
              href="#projects"
              className="px-7 py-3 bg-gradient-to-r from-[#d4af37] to-[#a67c52] text-[#1a0f0a] font-semibold tracking-wider uppercase text-sm hover:shadow-lg hover:shadow-[#d4af37]/30 transition-all"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-7 py-3 border border-[#a67c52]/60 text-[#f5e6d3] font-semibold tracking-wider uppercase text-sm hover:bg-[#a67c52]/20 transition-all"
            >
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-12 flex items-center gap-6 justify-center md:justify-start"
          >
            <Stat number="8+" label="Weeks Exp." />
            <div className="w-px h-10 bg-[#a67c52]/40" />
            <Stat number="4" label="Projects" />
            <div className="w-px h-10 bg-[#a67c52]/40" />
            <Stat number="2" label="Internships" />
          </motion.div>
        </div>

        {/* Decorative side info (hidden on mobile to preserve 3D) */}
        <div className="hidden md:block" />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs tracking-[0.3em] uppercase text-[#a67c52]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#d4af37] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="serif text-3xl gold-text">{number}</div>
      <div className="text-[10px] tracking-[0.2em] uppercase text-[#c8a27a]/70 mt-1">{label}</div>
    </div>
  );
}
