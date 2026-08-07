import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}%0AEmail: ${form.email}%0A%0A${form.message}`;
    window.location.href = `mailto:arslanraees12@gmail.com?subject=Portfolio Inquiry from ${form.name}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const socials = [
    {
      label: 'GitHub',
      href: 'https://github.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.43 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.2c-3.34.73-4.04-1.41-4.04-1.41-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.77.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      label: 'Vercel',
      href: 'https://vercel.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M12 2L2 20h20L12 2z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#231410] to-[#1a0f0a]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#a67c52]/5 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-label mb-4">— Let's Connect —</div>
          <h2 className="text-4xl md:text-6xl font-bold">
            Let's Grab <span className="italic-serif text-[#c8a27a]">Coffee</span>
            <br />&amp; <span className="gold-text">Collaborate</span>.
          </h2>
          <p className="mt-5 text-[#c8a27a]/70 max-w-xl mx-auto">
            Got an idea, a question, or just want to chat about code and caffeine?
            My inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 space-y-4"
          >
            <ContactItem
              label="Email"
              value="arslanraees12@gmail.com"
              href="mailto:arslanraees12@gmail.com"
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              }
            />
            <ContactItem
              label="Phone"
              value="+92 316 9553212"
              href="tel:+923169553212"
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.34 1.9.66 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.32 1.85.54 2.81.66A2 2 0 0 1 22 16.92z" />
                </svg>
              }
            />
            <ContactItem
              label="Location"
              value="Pakistan"
              href="#"
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              }
            />

            <div className="pt-6">
              <div className="text-xs tracking-[0.3em] uppercase text-[#a67c52] mb-4">
                — Find Me —
              </div>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 rounded-full border border-[#a67c52]/40 flex items-center justify-center text-[#c8a27a] hover:bg-[#d4af37] hover:text-[#1a0f0a] hover:border-[#d4af37] hover:scale-110 transition-all duration-300"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={onSubmit}
            className="md:col-span-3 glass p-8 rounded-sm space-y-5"
          >
            <Field
              label="Your Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
              placeholder="How should I call you?"
            />
            <Field
              label="Your Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              placeholder="you@example.com"
            />
            <div>
              <label className="block text-xs tracking-[0.3em] uppercase text-[#a67c52] mb-2">
                Message
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                required
                placeholder="Tell me about your project..."
                className="w-full bg-[#1a0f0a]/50 border border-[#a67c52]/30 text-[#f5e6d3] placeholder-[#a67c52]/40 px-4 py-3 focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="group w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#a67c52] text-[#1a0f0a] font-semibold tracking-[0.2em] uppercase text-sm hover:shadow-lg hover:shadow-[#d4af37]/30 transition-all flex items-center justify-center gap-3"
            >
              {sent ? 'Opening your email client...' : 'Send Message'}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="group glass p-5 flex items-center gap-4 hover:translate-x-1 transition-transform"
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#a67c52]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform">
        <div className="w-5 h-5">{icon}</div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs tracking-[0.3em] uppercase text-[#a67c52]">{label}</div>
        <div className="serif text-lg text-[#f5e6d3] truncate group-hover:text-[#d4af37] transition-colors">
          {value}
        </div>
      </div>
    </a>
  );
}

function Field({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="block text-xs tracking-[0.3em] uppercase text-[#a67c52] mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        placeholder={placeholder}
        className="w-full bg-[#1a0f0a]/50 border border-[#a67c52]/30 text-[#f5e6d3] placeholder-[#a67c52]/40 px-4 py-3 focus:outline-none focus:border-[#d4af37] transition-colors"
      />
    </div>
  );
}
