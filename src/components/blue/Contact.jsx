import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Send } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { PETAL_PATH, PETAL_COLORS } from './Art';
import { Blossom } from './Decor';
import { BrandIcon, Reveal, socialBg } from './shared';

const Petal = ({ size, color, id }) => (
  <svg viewBox="0 0 20 26" width={size} height={size * 1.3} className="block">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color[0]} />
        <stop offset="1" stopColor={color[1]} />
      </linearGradient>
    </defs>
    <path d={PETAL_PATH} fill={`url(#${id})`} />
  </svg>
);

let burstId = 0;

/* Tombol WhatsApp: tertarik ke kursor; hover & klik melepaskan kelopak */
const MagneticButton = () => {
  const still = useReducedMotion();
  const zone = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.4 });
  const [petals, setPetals] = useState([]);

  const burst = (count, reach) => {
    if (still) return;
    const made = Array.from({ length: count }, (_, i) => {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const r = reach * (0.55 + Math.random() * 0.6);
      return {
        id: burstId++,
        x: Math.cos(a) * r * 1.35,
        y: Math.sin(a) * r,
        rotate: (Math.random() - 0.5) * 720,
        size: 11 + Math.random() * 10,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        duration: 1 + Math.random() * 0.7,
      };
    });
    setPetals((list) => [...list.slice(-40), ...made]);
  };
  const remove = (id) => setPetals((list) => list.filter((p) => p.id !== id));

  const move = (e) => {
    if (still || e.pointerType !== 'mouse') return;
    const box = zone.current.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.28);
    y.set((e.clientY - box.top - box.height / 2) * 0.4);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div ref={zone} className="relative p-5 sm:p-7" onPointerMove={move} onPointerLeave={leave}>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2">
        {petals.map((p) => (
          <motion.span
            key={p.id}
            className="absolute block"
            style={{ left: -p.size / 2, top: -p.size / 2 }}
            initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
            animate={{ opacity: [1, 1, 0], x: p.x, y: [0, p.y, p.y + 70], scale: 1, rotate: p.rotate }}
            transition={{ duration: p.duration, ease: 'easeOut' }}
            onAnimationComplete={() => remove(p.id)}
          >
            <Petal size={p.size} color={p.color} id={`cb${p.id}`} />
          </motion.span>
        ))}
      </div>
      <motion.span className="relative block" style={{ x, y }}>
        <a
          href={profile.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="pf-btn"
          onPointerEnter={(e) => e.pointerType === 'mouse' && burst(9, 90)}
          onClick={() => burst(26, 170)}
        >
          <Send size="1rem" /> Chat on WhatsApp
        </a>
      </motion.span>
    </div>
  );
};

export const Contact = () => (
  <section id="contact" className="py-20 sm:py-28">
    <div className="pf-container">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-[#2563eb]/50 bg-gradient-to-br from-[#122150] via-[#0f1a3d] to-[#0a1022] px-6 pb-14 pt-14 text-center shadow-[0_0_60px_-15px_rgba(59,130,246,0.6)]">
          <Blossom size={90} className="pf-glow-img pf-slow-spin absolute -left-4 -top-4 opacity-40" />
          <Blossom size={70} className="pf-glow-img pf-slow-spin absolute -bottom-3 right-6 opacity-40" />
          <div className="relative">
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.3em] text-[var(--muted)]">Let&apos;s work together</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold">
              Have a project <span className="text-blue-neon">in mind?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[0.875rem] leading-relaxed text-[#c7d2ea]">
              I&apos;m open to freelance work, collaborations, and full-time opportunities. Drop me a message and let&apos;s build something great.
            </p>
            <div className="mt-2 flex justify-center">
              <MagneticButton />
            </div>
            <div className="mt-1 flex justify-center gap-3">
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
        </div>
      </Reveal>
    </div>
  </section>
);
