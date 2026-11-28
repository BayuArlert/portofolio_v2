import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye, X, Calendar, Award, LayoutTemplate, Server, Brain, Wrench, Github, ExternalLink, MessageCircle, Send,
} from 'lucide-react';
import { profile, about, certificates, education, skillGroups, projects, navLinks } from '../../data/portfolio';
import { Blossom } from './Decor';
import { HangingFan, BlossomBurst } from './Art';
import { Reveal, SectionTitle, BrandIcon, socialBg, scrollToId } from './shared';

/* ───────── About ───────── */
export const About = () => (
  <section id="about" className="relative py-20 sm:py-28">
    <div className="pf-container grid items-center gap-10 lg:grid-cols-[1fr_1.2fr_0.95fr]">
      <div>
        <SectionTitle eyebrow="Get to know me" title="About" highlight="Me" align="left" />
        <Reveal delay={0.1}>
          <p className="mt-5 text-[13px] leading-relaxed text-[#c7d2ea]">{about.paragraph}</p>
        </Reveal>
        <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.15 + i * 0.07}>
              <p className="text-2xl font-extrabold text-blue-neon">{s.value}</p>
              <p className="text-[11px] text-[var(--muted)]">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.15} className="mx-auto w-full max-w-[420px]">
        <HangingFan />
      </Reveal>

      <div className="space-y-5">
        {about.cards.map((c, i) => (
          <Reveal key={c.title} delay={0.2 + i * 0.1}>
            <div className="pf-card p-5">
              <h3 className="mb-2 text-sm font-bold text-[var(--blue-bright)]">{c.title}</h3>
              <p className="text-[12px] leading-relaxed text-[#c7d2ea]">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ───────── Modal gambar ───────── */
const ImageModal = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050914]/85 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="pf-card relative max-h-[90vh] w-full max-w-3xl overflow-auto p-3 hover:translate-y-0"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-full bg-[#0a1022]/80 p-2 text-white hover:bg-[#1d4ed8] cursor-pointer"
            >
              <X size={18} />
            </button>
            <img src={item.image} alt={item.title} className="w-full rounded-lg" />
            <div className="px-2 pb-2 pt-4">
              <h3 className="font-bold">{item.title}</h3>
              {item.sub && <p className="text-xs text-[var(--muted)]">{item.sub}</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ───────── Certificates ───────── */
export const Certificates = () => {
  const [open, setOpen] = useState(null);
  return (
    <section id="certificates" className="py-20 sm:py-24">
      <div className="pf-container">
        <SectionTitle title="Certificates" subtitle="Professional achievements & certifications" />
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {certificates.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="w-full sm:w-[320px]">
              <div className="pf-card flex h-full flex-col overflow-hidden">
                <button
                  onClick={() => setOpen({ ...c, sub: `${c.issuer} · ${c.date}` })}
                  className="group relative block aspect-[16/10] overflow-hidden cursor-pointer"
                >
                  <img src={c.image} alt={c.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#0a1022] to-transparent opacity-80" />
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold leading-snug">{c.title}</h3>
                    <span className="text-sm font-extrabold text-blue-neon">{c.year}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">{c.issuer}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span key={t} className="pf-tag">{t}</span>
                    ))}
                  </div>
                  <button
                    onClick={() => setOpen({ ...c, sub: `${c.issuer} · ${c.date}` })}
                    className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold text-[var(--blue-bright)] hover:text-[var(--sky)] cursor-pointer"
                  >
                    <Eye size={14} /> View Certificate
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <ImageModal item={open} onClose={() => setOpen(null)} />
    </section>
  );
};

/* ───────── Education ───────── */
export const Education = () => (
  <section id="education" className="py-20 sm:py-24">
    <div className="pf-container grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
      <Reveal className="mx-auto w-[240px] sm:w-[300px] md:w-[360px]">
        <BlossomBurst />
      </Reveal>
      <div>
        <SectionTitle title="Education" subtitle="My academic & learning journey" align="left" />
        <div className="mt-8 space-y-4">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <div className="pf-card p-5">
                <h3 className="text-sm font-bold">{e.title}</h3>
                <p className="mt-1 text-[11px] text-[var(--blue-bright)]">{e.place}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5"><Calendar size={12} /> {e.meta}</span>
                  <span className="inline-flex items-center gap-1.5"><Award size={12} /> {e.note}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ───────── Skills ───────── */
const skillIcons = { layout: LayoutTemplate, server: Server, brain: Brain, wrench: Wrench };

export const Skills = () => (
  <section id="skills" className="py-20 sm:py-24">
    <div className="pf-container">
      <SectionTitle title="My" highlight="Skills" subtitle="Tools & technologies I work with" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {skillGroups.map((g, i) => {
          const Icon = skillIcons[g.icon];
          return (
            <Reveal key={g.title} delay={i * 0.08}>
              <div className="pf-card h-full p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d4ed8]/25 text-[var(--sky)] shadow-[0_0_16px_rgba(59,130,246,0.35)]">
                    <Icon size={18} />
                  </span>
                  <h3 className="text-sm font-bold">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="pf-tag">{s}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

/* ───────── Projects ───────── */
export const Projects = () => {
  const [open, setOpen] = useState(null);
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="pf-container">
        <SectionTitle title="Featured" highlight="Projects" subtitle="Things I've built & services I offer" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <article className="pf-card flex h-full flex-col overflow-hidden">
                <button
                  onClick={() => setOpen({ image: p.image, title: p.title })}
                  className="group relative block aspect-[16/10] overflow-hidden bg-[#0a1022] cursor-pointer"
                  aria-label={`Lihat screenshot ${p.title}`}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  {p.service && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#1d4ed8] px-2.5 py-1 text-[10px] font-bold">
                      Service
                    </span>
                  )}
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-sm font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-[12px] leading-relaxed text-[var(--muted)]">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="pf-tag">{t}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-4 text-[11px] font-bold">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--blue-bright)] hover:text-[var(--sky)]">
                        <Github size={14} /> Code
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--blue-bright)] hover:text-[var(--sky)]">
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    {p.service && (
                      <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--blue-bright)] hover:text-[var(--sky)]">
                        <MessageCircle size={14} /> Order Service
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <ImageModal item={open} onClose={() => setOpen(null)} />
    </section>
  );
};

/* ───────── Contact & Footer ───────── */
export const Contact = () => (
  <section id="contact" className="py-20 sm:py-28">
    <div className="pf-container">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-[#2563eb]/50 bg-gradient-to-br from-[#122150] via-[#0f1a3d] to-[#0a1022] px-6 py-14 text-center shadow-[0_0_60px_-15px_rgba(59,130,246,0.6)]">
          <Blossom size={90} className="pf-glow-img absolute -left-4 -top-4 opacity-40" />
          <Blossom size={70} className="pf-glow-img absolute -bottom-3 right-6 opacity-40" />
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--muted)]">Let&apos;s work together</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold">
            Have a project <span className="text-blue-neon">in mind?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[13px] leading-relaxed text-[#c7d2ea]">
            I&apos;m open to freelance work, collaborations, and full-time opportunities. Drop me a message and let&apos;s build something great.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="pf-btn">
              <Send size={16} /> Chat on WhatsApp
            </a>
          </div>
          <div className="mt-7 flex justify-center gap-3">
            {profile.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="pf-social"
                style={{ background: socialBg[s.icon] }}
              >
                <BrandIcon name={s.icon} className="text-base" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="border-t border-[var(--line)] py-8">
    <div className="pf-container flex flex-col items-center justify-between gap-4 text-[11px] text-[var(--muted)] sm:flex-row">
      <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
      <div className="flex flex-wrap justify-center gap-4">
        {navLinks.map((l) => (
          <button key={l.id} onClick={() => scrollToId(l.id)} className="hover:text-[var(--blue-bright)] cursor-pointer">
            {l.label}
          </button>
        ))}
      </div>
    </div>
  </footer>
);
