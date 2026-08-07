export default function Footer() {
  return (
    <footer className="relative border-t border-[#a67c52]/20 bg-[#1a0f0a]">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37] to-[#a67c52] flex items-center justify-center text-[#1a0f0a] font-bold font-serif">
            A
          </div>
          <div>
            <div className="serif text-lg">
              Arslan <span className="gold-text">Raees</span>
            </div>
            <div className="text-xs tracking-[0.2em] uppercase text-[#a67c52]/70">
              Brewed with passion · Pakistan
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-[#a67c52]/70">
          © {new Date().getFullYear()} Arslan Raees. Crafted with{' '}
          <span className="text-[#d4af37]">♥</span>, React & espresso.
        </div>

        <div className="flex items-center gap-4 text-xs tracking-[0.2em] uppercase text-[#a67c52]/70">
          <a href="#home" className="hover:text-[#d4af37] transition-colors">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
