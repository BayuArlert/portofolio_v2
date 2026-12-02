import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ExternalLink, Github, MessageCircle } from 'lucide-react';
import { profile, projects, projectFilters } from '../../data/portfolio';
import { ImageModal } from './Sections';
import { Reveal, SectionTitle } from './shared';

const SPRING = { stiffness: 220, damping: 22, mass: 0.6 };
const MAX_TILT = 9;

/* Kartu miring 3D mengikuti kursor + kilau biru. Sentuh & kurangi-gerakan: datar. */
const TiltCard = ({ children }) => {
  const still = useReducedMotion();
  const glare = useRef(null);
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);

  const move = (e) => {
    if (still || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width;
    const py = (e.clientY - box.top) / box.height;
    rotateX.set((0.5 - py) * 2 * MAX_TILT);
    rotateY.set((px - 0.5) * 2 * MAX_TILT);
    glare.current.style.transform = `translate3d(${e.clientX - box.left}px, ${e.clientY - box.top}px, 0)`;
  };
  const leave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    // pembungkus tetap datar, supaya ukuran yang dibaca kursor tidak ikut miring
    <div className="pf-tilt h-full" onPointerMove={move} onPointerLeave={leave}>
      <motion.article
        className="pf-card relative flex h-full flex-col overflow-hidden"
        style={{ rotateX, rotateY, transformPerspective: 900 }}
      >
        {children}
        <span ref={glare} className="pf-tilt-glare" aria-hidden="true" />
      </motion.article>
    </div>
  );
};

const ProjectCard = ({ p, onOpen }) => (
  <TiltCard>
    <button
      onClick={onOpen}
      className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0a1022] cursor-pointer"
      aria-label={`Lihat screenshot ${p.title}`}
    >
      <img src={p.image} alt={p.title} loading="lazy" className="pf-pan h-full w-full object-cover" />
      {p.service && (
        <span className="absolute left-3 top-3 rounded-full bg-[#1d4ed8] px-2.5 py-1 text-[0.6875rem] font-bold">Service</span>
      )}
    </button>
    <div className="flex flex-1 flex-col p-5">
      <h3 className="text-sm font-bold">{p.title}</h3>
      <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-[var(--muted)]">{p.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <span key={t} className="pf-tag">{t}</span>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-4 text-[0.75rem] font-bold">
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="pf-link inline-flex items-center gap-1.5 text-[var(--blue-bright)] hover:text-[var(--sky)]">
            <Github size="0.875rem" /> Code
          </a>
        )}
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="pf-link inline-flex items-center gap-1.5 text-[var(--blue-bright)] hover:text-[var(--sky)]">
            <ExternalLink size="0.875rem" /> Live Demo
          </a>
        )}
        {p.service && (
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="pf-link inline-flex items-center gap-1.5 text-[var(--blue-bright)] hover:text-[var(--sky)]">
            <MessageCircle size="0.875rem" /> Order Service
          </a>
        )}
      </div>
    </div>
  </TiltCard>
);

export const Projects = () => {
  const [open, setOpen] = useState(null);
  const [filter, setFilter] = useState('all');
  const shown = projects.filter((p) => filter === 'all' || p.category === filter);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="pf-container">
        <SectionTitle title="Featured" highlight="Projects" subtitle="Things I've built & services I offer" />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {projectFilters.map((f) => {
            const on = f.id === filter;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                aria-pressed={on}
                className={`pf-filter relative rounded-full border border-[var(--line)] px-4 py-2 text-[0.75rem] font-bold transition-colors cursor-pointer ${
                  on ? 'text-white' : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8] shadow-[0_4px_18px_-4px_rgba(56,189,248,0.8)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </Reveal>

        <div className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1], layout: { type: 'spring', stiffness: 260, damping: 30 } }}
              >
                <ProjectCard p={p} onOpen={() => setOpen({ image: p.image, title: p.title })} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <ImageModal item={open} onClose={() => setOpen(null)} />
    </section>
  );
};
