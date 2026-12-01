import { useEffect, useState } from 'react';
import { motion, motionValue, AnimatePresence, useTransform } from 'framer-motion';
import { Eye, X, Calendar, Award } from 'lucide-react';
import { profile, certificates, education, navLinks } from '../../data/portfolio';
import { BlossomBurst } from './Art';
import { Reveal, SectionTitle, scrollToId } from './shared';

/* ───────── Modal gambar ───────── */
export const ImageModal = ({ item, onClose }) => {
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
            className="pf-card relative max-h-[90dvh] w-full max-w-3xl overflow-auto p-3 hover:translate-y-0"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-full bg-[#0a1022]/80 p-2 text-white hover:bg-[#1d4ed8] cursor-pointer"
            >
              <X size="1.125rem" />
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
const SETTLED = motionValue(1);

// `progress`: progres kibasan kipas; isi section tertiup masuk dari kiri oleh kibasan kedua
export const Certificates = ({ progress = SETTLED, style }) => {
  const [open, setOpen] = useState(null);
  const easeOut = { ease: (t) => 1 - (1 - t) ** 3 };
  const titleX = useTransform(progress, [0.62, 0.82], [-260, 0], easeOut);
  const titleOpacity = useTransform(progress, [0.62, 0.74], [0, 1]);
  const cardsX = useTransform(progress, [0.66, 0.89], [-380, 0], easeOut);
  const cardsRot = useTransform(progress, [0.66, 0.89], [-9, 0], easeOut);
  const cardsOpacity = useTransform(progress, [0.66, 0.78], [0, 1]);
  return (
    // z-index di container, bukan di section, supaya modal tetap di atas navbar
    <section id="certificates" className="flex flex-col justify-center py-20 sm:py-24" style={style}>
      <div className="pf-container relative z-10">
        <motion.div style={{ x: titleX, opacity: titleOpacity }}>
          <SectionTitle title="Certificates" subtitle="Professional achievements & certifications" />
        </motion.div>
        <motion.div style={{ x: cardsX, rotate: cardsRot, opacity: cardsOpacity }} className="mt-12 flex flex-wrap justify-center gap-6">
          {certificates.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="w-full sm:w-[20rem]">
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
                  <p className="mt-1 text-[0.75rem] text-[var(--muted)]">{c.issuer}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span key={t} className="pf-tag">{t}</span>
                    ))}
                  </div>
                  <button
                    onClick={() => setOpen({ ...c, sub: `${c.issuer} · ${c.date}` })}
                    className="pf-link mt-5 inline-flex items-center gap-2 text-[0.75rem] font-bold text-[var(--blue-bright)] hover:text-[var(--sky)] cursor-pointer"
                  >
                    <Eye size="0.875rem" /> View Certificate
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </motion.div>
      </div>
      <ImageModal item={open} onClose={() => setOpen(null)} />
    </section>
  );
};

/* ───────── Education ───────── */
export const Education = () => (
  <section id="education" className="py-20 sm:py-24">
    <div className="pf-container grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
      <Reveal className="mx-auto w-[15rem] sm:w-[18.75rem] md:w-[22.5rem]">
        <BlossomBurst />
      </Reveal>
      <div>
        <SectionTitle title="Education" subtitle="My academic & learning journey" align="left" />
        <div className="mt-8 space-y-4">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <div className="pf-card p-5">
                <h3 className="text-sm font-bold">{e.title}</h3>
                <p className="mt-1 text-[0.75rem] text-[var(--blue-bright)]">{e.place}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-[0.75rem] text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5"><Calendar size="0.75rem" /> {e.meta}</span>
                  <span className="inline-flex items-center gap-1.5"><Award size="0.75rem" /> {e.note}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="border-t border-[var(--line)] py-8">
    <div className="pf-container flex flex-col items-center justify-between gap-4 text-[0.75rem] text-[var(--muted)] sm:flex-row">
      <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
      <div className="flex flex-wrap justify-center gap-4">
        {navLinks.map((l) => (
          <button key={l.id} onClick={() => scrollToId(l.id)} className="pf-link hover:text-[var(--blue-bright)] cursor-pointer">
            {l.label}
          </button>
        ))}
      </div>
    </div>
  </footer>
);
