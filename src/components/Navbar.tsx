import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#1a0f0a]/80 backdrop-blur-lg border-b border-[#a67c52]/20 py-3'
          : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#d4af37] to-[#a67c52] flex items-center justify-center text-[#1a0f0a] font-bold font-serif text-lg group-hover:scale-110 transition-transform">
            A
          </div>
          <span className="serif text-xl tracking-wide">
            Arslan <span className="gold-text">Raees</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l, i) => (
            <motion.li
              key={l.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
            >
              <a
                href={l.href}
                className="text-sm tracking-wider uppercase text-[#c8a27a] hover:text-[#d4af37] transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#d4af37] group-hover:w-full transition-all duration-300" />
              </a>
            </motion.li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-block px-5 py-2 text-sm tracking-wider uppercase border border-[#a67c52]/60 text-[#f5e6d3] hover:bg-[#d4af37] hover:text-[#1a0f0a] hover:border-[#d4af37] transition-all duration-300"
        >
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
}
