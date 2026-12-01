import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub, faLinkedin, faInstagram, faReact, faLaravel, faNodeJs, faPython, faJs, faGitAlt,
} from '@fortawesome/free-brands-svg-icons';
import { Blossom } from './Decor';

export const brandIcons = {
  github: faGithub,
  linkedin: faLinkedin,
  instagram: faInstagram,
  react: faReact,
  laravel: faLaravel,
  node: faNodeJs,
  python: faPython,
  js: faJs,
  git: faGitAlt,
};

export const socialBg = {
  github: '#1f2937',
  linkedin: '#0a66c2',
  instagram: 'linear-gradient(45deg,#f58529,#dd2a7b,#8134af)',
};

export const BrandIcon = ({ name, className }) => <FontAwesomeIcon icon={brandIcons[name]} className={className} />;

/** acak tetap: nilai yang sama di setiap render */
export const rnd = (i, salt) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

export const useMedia = (query) => {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
};

const easeInOutSine = (t) => 0.5 - Math.cos(Math.PI * t) / 2;
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let navToken = 0; // klik baru membatalkan perpindahan pudar yang masih berjalan

/** Pudar → lompat → muncul. Dipakai untuk lompatan jauh supaya adegan kipas tidak diputar kilat. */
const fadeJump = async (lenis, y) => {
  const token = ++navToken;
  const main = document.querySelector('main');
  main.getAnimations().forEach((a) => a.cancel());
  const out = main.animate({ opacity: [1, 0] }, { duration: 320, easing: 'ease-in', fill: 'forwards' });
  await wait(330); // pakai timer, bukan out.finished, supaya tidak menggantung saat frame tertahan
  if (token !== navToken) return;
  lenis.scrollTo(y, { immediate: true, force: true });
  // beri waktu animasi yang terikat scroll menyusul sebelum halaman dimunculkan
  await wait(80);
  if (token !== navToken) return;
  main.animate({ opacity: [0, 1] }, { duration: 600, easing: 'ease-out' });
  out.cancel();
  // pengaman: halaman tidak boleh tertinggal transparan
  await wait(650);
  if (token === navToken) main.getAnimations().forEach((a) => a.cancel());
};

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = window.__lenis;
  if (!lenis) {
    el.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  navToken += 1;
  document.querySelector('main').getAnimations().forEach((a) => a.cancel());

  const from = window.scrollY;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16; // navbar ikut membesar di monitor besar
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const to = clamp(el.getBoundingClientRect().top + from + Number(el.dataset.scrollOffset ?? -90) * rem, 0, max);
  const dist = Math.abs(to - from);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis.scrollTo(to, { immediate: true, force: true });
    return;
  }

  // apakah perjalanan ini melewati adegan kibasan kipas?
  const stage = document.querySelector('[data-fan-stage]');
  if (stage) {
    const top = stage.getBoundingClientRect().top + from;
    const len = stage.offsetHeight - window.innerHeight;
    const crossed = Math.min(Math.max(from, to), top + len * 0.9) - Math.max(Math.min(from, to), top + len * 0.15);
    if (crossed > len * 0.05) {
      if (dist <= len * 1.25) {
        // About <-> Certificates: putar kibasannya dengan tempo pelan
        lenis.scrollTo(to, { duration: clamp((dist / len) * 3.4, 1.4, 3.8), easing: easeInOutSine });
      } else fadeJump(lenis, to);
      return;
    }
  }
  lenis.scrollTo(to, { duration: clamp(0.9 + dist / 2200, 1.1, 2.2), easing: easeInOutCubic });
};

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const Reveal = ({ children, delay = 0, className = '', as = 'div' }) => {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </Comp>
  );
};

/** Judul section dengan bunga di kiri-kanan, seperti di referensi */
export const SectionTitle = ({ eyebrow, title, highlight, subtitle, align = 'center' }) => (
  <Reveal className={align === 'center' ? 'text-center' : ''}>
    {eyebrow && (
      <p className="mb-2 text-[0.75rem] font-bold uppercase tracking-[0.25em] text-[var(--muted)]">{eyebrow}</p>
    )}
    <h2
      className={`flex items-center gap-2 sm:gap-3 text-3xl sm:text-4xl font-extrabold ${
        align === 'center' ? 'justify-center' : ''
      }`}
    >
      <Blossom size={28} className="pf-glow-img shrink-0" />
      <span>
        {title} {highlight && <span className="text-blue-neon">{highlight}</span>}
      </span>
      <Blossom size={28} className="pf-glow-img shrink-0" />
    </h2>
    {subtitle && <p className="mt-3 text-xs sm:text-sm text-[var(--muted)]">{subtitle}</p>}
  </Reveal>
);
