import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, animate, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, MessageCircle, X } from 'lucide-react';
import { profile, projects, projectFilters } from '../../data/portfolio';
import { Reveal, SectionTitle, useMedia } from './shared';

/* ─────────────────────────────────────────────────────────────
   Projects: roda kartu. Kartu tersusun melingkar, yang di puncak
   adalah proyek aktif. Putar dengan drag / geser, tombol panah,
   keyboard, atau klik kartu. Klik kartu aktif → panel detail.
   Berapa pun jumlah proyeknya, roda tetap muat (kartu berputar).
   ───────────────────────────────────────────────────────────── */

const LIST = projects.map((p, i) => ({ ...p, no: String(i + 1).padStart(2, '0') }));
const CATEGORY = Object.fromEntries(projectFilters.map((f) => [f.id, f.label]));
const remPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
// jarak melingkar ke [-n/2, n/2)
const wrap = (d, n) => ((((d % n) + n * 1.5) % n) - n / 2);
const rectOf = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
};

// ukuran roda dalam rem
const GEO = {
  wide: { R: 27, cw: 12.5, ch: 16.5, gap: 0.92, ring: 2.2, info: 11, lift: 1.2 },
  narrow: { R: 16, cw: 9.5, ch: 12.75, gap: 0.98, ringR: 12.5, info: 12, lift: 0.9 },
};
const PAD = 3;

const useGeometry = (wide) => {
  const [rem, setRem] = useState(16);
  useLayoutEffect(() => {
    const on = () => setRem(remPx());
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const g = wide ? GEO.wide : GEO.narrow;
  const C = PAD + g.ch / 2 + g.R; // pusat roda dari atas panggung
  // jari-jari cincin tulisan; di HP dibuat lebih besar supaya tidak menabrak judul
  const r = g.ringR ?? g.R - g.ch / 2 - g.ring;
  return {
    ...g,
    rem,
    C,
    r,
    infoTop: C - r * 0.72, // di dalam lingkaran dalam, di bawah tulisan cincin
    H: C - r * 0.72 + g.info,
    step: ((g.cw * g.gap) / g.R) * (180 / Math.PI), // derajat antar kartu
    perCard: g.cw * g.gap * rem, // px drag untuk pindah satu kartu
  };
};

/* ───────── Satu kartu di roda ───────── */
const WheelCard = ({ p, i, n, loop, rot, geo, active, onClick }) => {
  const d = useTransform(rot, (r) => (loop ? wrap(i - r, n) : i - r));
  const transform = useTransform(d, (v) => {
    const near = Math.max(0, 1 - Math.abs(v));
    const out = (geo.R + near * geo.lift) * geo.rem;
    return `translate(-50%, -50%) rotate(${v * geo.step}deg) translateY(${-out}px) scale(${1 + near * 0.07})`;
  });
  const opacity = useTransform(d, (v) => {
    const edge = clamp01((82 - Math.abs(v * geo.step)) / 22);
    const seam = loop ? clamp01((n / 2 - Math.abs(v)) / 0.7) : 1; // titik sambung roda tak terlihat
    return Math.min(edge, seam);
  });
  const zIndex = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 10));
  const visibility = useTransform(opacity, (o) => (o < 0.02 ? 'hidden' : 'visible'));

  return (
    <motion.button
      type="button"
      data-card={i}
      onClick={onClick}
      tabIndex={active ? 0 : -1}
      aria-label={active ? `${p.title} — view details` : p.title}
      className={`pf-wheel-card cursor-pointer ${active ? 'is-active' : ''}`}
      style={{
        top: `${geo.C}rem`,
        width: `${geo.cw}rem`,
        height: `${geo.ch}rem`,
        transform,
        opacity,
        zIndex,
        visibility,
      }}
    >
      <span className="pf-wheel-img">
        <img src={p.image} alt="" loading="lazy" draggable="false" />
        {p.service && <span className="pf-wheel-badge">Service</span>}
      </span>
      <span className="pf-wheel-body">
        <span className="pf-wheel-no">{p.no} · {CATEGORY[p.category] ?? p.category}</span>
        <span className="pf-wheel-title">{p.title}</span>
        <span className="pf-wheel-tech">{p.tech.slice(0, 3).join(' · ')}</span>
      </span>
    </motion.button>
  );
};

/* ───────── Cincin tulisan di pusat roda (ikut berputar) ───────── */
const RING_TEXT = 'PROJECTS ✿ PORTFOLIO ✿ ';
const Ring = ({ rot, geo }) => {
  const rotate = useTransform(rot, (r) => -r * geo.step * 0.6);
  const size = geo.r * 2;
  return (
    <div
      aria-hidden="true"
      className="pf-wheel-ring"
      style={{ top: `${geo.C}rem`, width: `${size}rem`, height: `${size}rem` }}
    >
    <motion.svg viewBox="0 0 200 200" className="h-full w-full" style={{ rotate }}>
      <defs>
        <path id="pf-ring-path" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
      </defs>
      <circle cx="100" cy="100" r="99" fill="none" stroke="rgba(96,165,250,0.35)" strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
      <circle cx="100" cy="100" r="77" fill="none" stroke="rgba(96,165,250,0.18)" vectorEffect="non-scaling-stroke" />
      <text fill="rgba(147,163,196,0.75)" fontSize="9" letterSpacing="3">
        <textPath href="#pf-ring-path" textLength="548" lengthAdjust="spacing">
          {RING_TEXT.repeat(4)}
        </textPath>
      </text>
    </motion.svg>
    </div>
  );
};

/* ───────── Roda ───────── */
const CardWheel = ({ items, onOpen }) => {
  const still = useReducedMotion();
  const wide = useMedia('(min-width: 768px)');
  const geo = useGeometry(wide);
  const n = items.length;
  const loop = n >= 5; // sedikit kartu: tidak melingkar, cukup berhenti di ujung
  const rot = useMotionValue(0);
  const target = useRef(0);
  const anim = useRef(null);
  const drag = useRef(null);
  const swallowClick = useRef(false);
  const wheelIdle = useRef(0);
  const [active, setActive] = useState(0);

  const indexOf = useCallback(
    (r) => (loop ? ((Math.round(r) % n) + n) % n : Math.min(n - 1, Math.max(0, Math.round(r)))),
    [loop, n],
  );

  useEffect(() => rot.on('change', (r) => setActive(indexOf(r))), [rot, indexOf]);

  const settle = (to) => {
    const t = loop ? to : Math.min(n - 1, Math.max(0, to));
    target.current = t;
    anim.current?.stop();
    anim.current = animate(rot, t, still ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 26, mass: 0.9 });
  };
  const go = (delta) => settle(Math.round(target.current) + delta);
  const pick = (i) => settle(loop ? Math.round(target.current + wrap(i - target.current, n)) : i);

  // daftar berubah (filter): kembali ke kartu pertama
  useEffect(() => {
    anim.current?.stop();
    rot.set(0);
    target.current = 0;
    setActive(0);
  }, [items, rot]);

  const down = (e) => {
    if (e.button !== 0) return;
    anim.current?.stop();
    drag.current = { x: e.clientX, r0: rot.get(), moved: false, id: e.pointerId, vx: 0, lx: e.clientX, lt: e.timeStamp };
  };
  const move = (e) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.moved && Math.abs(dx) > 6) {
      g.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* pointer sudah lepas */
      }
    }
    if (!g.moved) return;
    let r = g.r0 - dx / geo.perCard;
    if (!loop) r = Math.min(n - 1 + 0.35, Math.max(-0.35, r));
    rot.set(r);
    const dt = e.timeStamp - g.lt;
    if (dt > 0) g.vx = 0.8 * ((e.clientX - g.lx) / dt) + 0.2 * g.vx;
    g.lx = e.clientX;
    g.lt = e.timeStamp;
  };
  const up = (e) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    drag.current = null;
    const dx = e.clientX - g.x;
    if (!g.moved && Math.abs(dx) > 6) {
      // tidak ada pointermove di antaranya (lompatan): tetap dihitung sebagai geser
      g.moved = true;
      rot.set(g.r0 - dx / geo.perCard);
    }
    if (!g.moved) return settle(Math.round(target.current));
    swallowClick.current = true;
    setTimeout(() => (swallowClick.current = false), 0);
    // lemparan: kecepatan (px/ms) menambah beberapa kartu
    const fling = Math.max(-4, Math.min(4, (-g.vx * 220) / geo.perCard));
    settle(Math.round(rot.get() + fling));
  };
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // scroll vertikal tetap untuk halaman
    anim.current?.stop();
    rot.set(rot.get() + e.deltaX / geo.perCard);
    clearTimeout(wheelIdle.current);
    wheelIdle.current = setTimeout(() => settle(Math.round(rot.get())), 120);
  };
  useEffect(() => () => clearTimeout(wheelIdle.current), []);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else return;
    e.preventDefault();
  };

  const clickCard = (i) => (e) => {
    if (swallowClick.current) return;
    if (i === active) onOpen(items[i], rectOf(e.currentTarget));
    else pick(i);
  };

  const cur = items[active];
  return (
    <div
      className="pf-wheel"
      style={{ height: `${geo.H}rem` }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onWheel={onWheel}
      onKeyDown={onKey}
    >
      <Ring rot={rot} geo={geo} />
      {items.map((p, i) => (
        <WheelCard key={p.title} p={p} i={i} n={n} loop={loop} rot={rot} geo={geo} active={i === active} onClick={clickCard(i)} />
      ))}

      {cur && (
        <div className="pf-wheel-info" style={{ top: `${geo.infoTop}rem` }}>
          <span className="pf-wheel-caret" aria-hidden="true">▲</span>
          <div className="flex items-center justify-center gap-4">
            <button type="button" onClick={() => go(-1)} aria-label="Previous project" className="pf-wheel-arrow cursor-pointer">◀</button>
            <p className="pf-wheel-count" aria-live="polite">
              <span className="text-[var(--text)]">{String(active + 1).padStart(2, '0')}</span> / {String(n).padStart(2, '0')}
            </p>
            <button type="button" onClick={() => go(1)} aria-label="Next project" className="pf-wheel-arrow cursor-pointer">▶</button>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cur.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <p className="mt-2 text-sm font-extrabold sm:text-base">{cur.title}</p>
              <button
                type="button"
                onClick={(e) => onOpen(cur, rectOf(e.currentTarget.closest('.pf-wheel').querySelector('.pf-wheel-card.is-active')))}
                className="pf-link mt-2 inline-flex items-center gap-1 text-[0.75rem] font-bold text-[var(--sky)] cursor-pointer"
              >
                View details <ArrowUpRight size="0.875rem" />
              </button>
            </motion.div>
          </AnimatePresence>
          <p className="pf-wheel-hint" aria-hidden="true">drag / swipe to spin</p>
        </div>
      )}
    </div>
  );
};

/* ───────── Filter ───────── */
const Filters = ({ value, onChange }) => (
  <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
    {projectFilters.map((f) => {
      const on = f.id === value;
      return (
        <button
          key={f.id}
          onClick={() => onChange(f.id)}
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
);

/* ───────── Panel detail: membesar dari posisi yang diklik ───────── */
const ProjectModal = ({ item, onClose }) => {
  const still = useReducedMotion();
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    window.__lenis?.stop();
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.__lenis?.start();
    };
  }, [item, onClose]);

  const from = (() => {
    if (!item?.from || still) return { opacity: 0, scale: 0.96 };
    const w = Math.min(window.innerWidth * 0.92, 56 * remPx());
    return {
      opacity: 0,
      x: item.from.x - window.innerWidth / 2,
      y: item.from.y - window.innerHeight / 2,
      scale: Math.min(1, Math.max(0.2, item.from.w / w)),
    };
  })();

  const p = item?.p;
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050914]/85 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.05 } }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={p.title}
            initial={from}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={from}
            transition={{ type: 'spring', stiffness: 240, damping: 28, mass: 0.8, opacity: { duration: 0.2 } }}
            onClick={(e) => e.stopPropagation()}
            className="pf-card relative grid max-h-[90dvh] w-full max-w-[56rem] overflow-auto hover:translate-y-0 md:grid-cols-[1.35fr_1fr]"
          >
            <button
              ref={closeBtn}
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 rounded-full bg-[#0a1022]/80 p-2 text-white hover:bg-[#1d4ed8] cursor-pointer"
            >
              <X size="1.125rem" />
            </button>
            <div className="bg-[#0a1022] md:min-h-full">
              <img src={p.image} alt={p.title} className="h-full max-h-[50dvh] w-full object-contain md:max-h-none md:object-cover md:object-left-top" />
            </div>
            <div className="flex flex-col p-6">
              <p className="text-[0.6875rem] font-bold tracking-[0.2em] text-[var(--blue-bright)]">
                {p.no} · {(CATEGORY[p.category] ?? p.category).toUpperCase()}
                {p.service && ' · SERVICE'}
              </p>
              <h3 className="mt-2 pr-8 text-lg font-extrabold">{p.title}</h3>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-[#c7d2ea]">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => <span key={t} className="pf-tag">{t}</span>)}
              </div>
              <div className="mt-6 flex flex-wrap gap-3 pt-2 md:mt-auto">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="pf-btn">
                    <ExternalLink size="1rem" /> Live Demo
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="pf-btn-ghost">
                    <Github size="1rem" /> Code
                  </a>
                )}
                {p.service && (
                  <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="pf-btn">
                    <MessageCircle size="1rem" /> Order Service
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Projects = () => {
  const [open, setOpen] = useState(null);
  const [filter, setFilter] = useState('all');
  const items = useMemo(() => LIST.filter((p) => filter === 'all' || p.category === filter), [filter]);
  const onOpen = useCallback((p, from) => setOpen({ p, from }), []);
  const onClose = useCallback(() => setOpen(null), []);

  return (
    <section id="projects" className="overflow-x-clip py-20 sm:py-24">
      <div className="pf-container">
        <SectionTitle title="Featured" highlight="Projects" subtitle="Things I've built & services I offer" />
        <Filters value={filter} onChange={setFilter} />
      </div>
      <Reveal className="mt-6">
        <CardWheel items={items} onOpen={onOpen} />
      </Reveal>
      <ProjectModal item={open} onClose={onClose} />
    </section>
  );
};
