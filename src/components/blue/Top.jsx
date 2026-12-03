import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Send, FolderGit2 } from 'lucide-react';
import { profile, navLinks, techBand } from '../../data/portfolio';
import { Blossom, FallingPetals } from './Decor';
import { BrandIcon, socialBg, scrollToId } from './shared';

/* ───────── Navbar ───────── */
export const Navbar = () => {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Section terakhir yang sudah melewati tengah layar. Elemen dicari ulang setiap kali,
    // karena About & Certificates diganti saat tata letak berubah (layar diputar / diubah ukurannya).
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight * 0.5;
      const current = navLinks.filter((l) => {
        const el = document.getElementById(l.id);
        return el && el.getBoundingClientRect().top <= mid;
      }).pop();
      if (current) setActive(current.id);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  const [first, rest] = [profile.shortName.slice(0, 2), profile.shortName.slice(2)];

  return (
    <header className="pf-header fixed inset-x-0 top-3 sm:top-5 z-50 px-4">
      <nav className="mx-auto flex max-w-[47.5rem] items-center justify-between gap-4 rounded-2xl border border-white/40 bg-gradient-to-r from-[#e0f2fe] via-[#dbeafe] to-[#bfdbfe] px-4 py-2.5 shadow-[0_8px_30px_-8px_rgba(59,130,246,0.6)] text-[#0b1a3a]">
        <button onClick={() => go('home')} className="py-2 -my-2 text-base font-extrabold tracking-wide cursor-pointer">
          <span className="text-[#1d4ed8]">{first}</span>
          {rest}
        </button>

        <ul className="hidden md:flex items-center gap-5 text-[0.75rem] font-bold">
          {navLinks.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className={`pf-nav-link cursor-pointer ${active === l.id ? 'active text-[#1d4ed8]' : ''}`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8] pf-hire px-4 py-1.5 text-[0.75rem] font-bold text-white shadow-[0_4px_14px_-4px_rgba(37,99,235,0.9)] hover:brightness-110 transition"
          >
            Hire Me
          </a>
          <button
            className="md:hidden p-2.5 -m-1 rounded-lg hover:bg-white/50 cursor-pointer"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size="1.25rem" /> : <Menu size="1.25rem" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden mx-auto mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto max-w-[47.5rem] rounded-2xl border border-[var(--line)] bg-[#0f1833]/95 backdrop-blur p-2 text-sm font-bold"
          >
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl cursor-pointer ${
                    active === l.id ? 'bg-[#1d4ed8]/25 text-[var(--blue-bright)]' : 'text-[var(--text)]'
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

/* ───────── Typing effect ───────── */
const useTyping = (words, speed = 85, pause = 1400) => {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === '') {
      setDeleting(false);
      setI((v) => v + 1);
    } else {
      t = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
};

/* dipisah supaya ketikan tidak merender ulang seluruh hero setiap huruf */
const Typed = () => (
  <>
    {useTyping(profile.roles)}
    <span className="pf-caret" />
  </>
);

/* ───────── Foto hero: jas (utama) → kimono saat hover / tap ───────── */
const HeroPhoto = () => {
  const [alt, setAlt] = useState(false);
  return (
    <div
      className={`pf-hero-photo relative ${alt ? 'is-alt' : ''}`}
      // mouse: hover untuk ganti; layar sentuh: ketuk untuk ganti bolak-balik
      onPointerEnter={(e) => e.pointerType === 'mouse' && setAlt(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setAlt(false)}
      onPointerUp={(e) => e.pointerType !== 'mouse' && setAlt((v) => !v)}
      onFocus={() => setAlt(true)}
      onBlur={() => setAlt(false)}
      tabIndex={0}
      role="img"
      aria-label={`${profile.fullName} — arahkan kursor untuk melihat foto berkimono`}
    >
      <div className="pf-hero-glow" />
      <img src={profile.photos.formal} alt={`${profile.fullName} — Full-Stack Web Developer & AI Builder`} width="880" height="900" className="pf-hero-img pf-hero-formal" draggable="false" />
      <img src={profile.photos.alt} alt="" width="880" height="900" className="pf-hero-img pf-hero-alt" draggable="false" />
      <Blossom size={42} className="pf-glow-img absolute right-[8%] top-[16%] pointer-events-none" />
      <Blossom size={26} className="pf-glow-img absolute left-[10%] top-[42%] pointer-events-none" />
      <span className="pf-hero-hint">
        {alt ? (
          '✿ Kimono'
        ) : (
          <>
            <span className="pf-hint-mouse">✿ Hover me</span>
            <span className="pf-hint-touch">✿ Tap me</span>
          </>
        )}
      </span>
    </div>
  );
};

/* ───────── Hero ───────── */
export const Hero = () => {
  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="home" className="pf-hero relative flex flex-col justify-end overflow-hidden pt-28 sm:pt-32">
      <FallingPetals />
      <div className="pf-container pf-hero-grid relative grid items-end gap-8 md:grid-cols-[1fr_1.1fr] md:gap-6">
        <motion.div variants={stagger} initial="hidden" animate="show" className="pf-hero-text order-1 pb-4 md:order-2 md:self-center md:pb-16 md:pl-4">
          <motion.p variants={item} className="mb-3 text-[0.75rem] font-bold uppercase tracking-[0.3em] text-[var(--muted)]">
            {profile.fullName}
          </motion.p>
          <motion.h1 variants={item} className="flex items-center gap-2 sm:gap-3 text-[clamp(1.75rem,9vw,2.1rem)] leading-tight sm:text-5xl md:text-[2.1rem] lg:text-5xl font-extrabold">
            <Blossom size={30} className="pf-glow-img shrink-0" />
            <span>
              Hi, I&apos;m <span className="text-blue-neon">{profile.shortName}</span>
            </span>
            <Blossom size={30} className="pf-glow-img shrink-0" />
          </motion.h1>
          <motion.p variants={item} className="mt-2 min-h-[1.5em] text-xl sm:text-3xl md:text-2xl lg:text-3xl font-bold text-[var(--blue-bright)]">
            I&apos;m <Typed />
          </motion.p>
          <motion.p variants={item} className="mt-5 max-w-[32.5rem] text-[0.875rem] sm:text-sm leading-relaxed text-[var(--muted)]">
            {profile.intro}
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="pf-btn">
              <Send size="1rem" /> Get In Touch
            </a>
            <button onClick={() => scrollToId('projects')} className="pf-btn-ghost cursor-pointer">
              <FolderGit2 size="1rem" /> View Projects
            </button>
          </motion.div>
          <motion.div variants={item} className="mt-6 flex items-center gap-3">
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
          </motion.div>
        </motion.div>

        {/* Foto di kiri (badan menghadap ke kanan, ke arah teks) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="pf-hero-figure order-2 mx-auto w-[min(18.75rem,100%)] self-end sm:w-[23.75rem] md:order-1 md:mx-0 md:w-full md:max-w-[33rem]"
        >
          <HeroPhoto />
        </motion.div>
      </div>
    </section>
  );
};

/* ───────── Strip teknologi (gradient biru) ───────── */
export const TechBand = () => {
  const list = [...techBand, ...techBand];
  return (
    <div className="relative overflow-hidden border-y border-[#1e3a8a]/60 bg-gradient-to-b from-[#0d1530] via-[#13307a] to-[#1d4ed8] py-5">
      <div className="pf-marquee flex w-max items-center">
        {list.map((t, i) => (
          <div key={i} className="flex items-center gap-3 px-8 sm:px-12 text-xs text-[#dbeafe]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[var(--sky)] shadow-[0_0_14px_rgba(125,211,252,0.5)]">
              <BrandIcon name={t.icon} className="text-base" />
            </span>
            {t.name}
            <span className="ml-8 sm:ml-12 h-5 w-px bg-white/20" />
          </div>
        ))}
      </div>
    </div>
  );
};
