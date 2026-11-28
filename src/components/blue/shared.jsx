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

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90 });
  else el.scrollIntoView({ behavior: 'smooth' });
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
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--muted)]">{eyebrow}</p>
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
