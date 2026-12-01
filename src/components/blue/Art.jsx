import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';

/* ─────────────────────────────────────────────────────────────
   Kipas bergelantung: badan kipas berayun pelan seperti pendulum,
   rumbai berayun sendiri dengan sedikit jeda (follow-through)
   supaya terasa menggantung.
   ───────────────────────────────────────────────────────────── */
export const HangingFan = ({ className = '' }) => (
  <div className={`pf-fan ${className}`}>
    <div className="pf-fan-body">
      <img src="/images/fan-body.webp" alt="Kipas Jepang biru" width="908" height="775" draggable="false" className="block w-full select-none" />
      <img
        src="/images/fan-tassel.webp"
        alt=""
        aria-hidden="true"
        width="908"
        height="775"
        draggable="false"
        className="pf-fan-tassel absolute inset-0 block w-full select-none"
      />
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────
   Bunga yang bisa diklik: tiap klik menjatuhkan kelopak SVG
   dari titik yang diklik.
   ───────────────────────────────────────────────────────────── */
export const PETAL_PATH = 'M10 0 C 17 4 20 13 16 21 C 13 26 7 26 4 21 C 0 13 3 4 8 1 L 9 3 Z';
export const PETAL_COLORS = [
  ['#ffffff', '#93a8f5'],
  ['#eef2ff', '#6b84ee'],
  ['#dbe4ff', '#4f6be0'],
  ['#f5f7ff', '#a5b4fc'],
];

let petalId = 0;

const makePetals = (x, y, height) =>
  Array.from({ length: 14 }, () => {
    const dir = Math.random() < 0.5 ? -1 : 1;
    const fall = height - y + 140 + Math.random() * 80;
    return {
      id: petalId++,
      x: x + (Math.random() - 0.5) * 90,
      y: y + (Math.random() - 0.5) * 60,
      size: 12 + Math.random() * 12,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      fall,
      drift: dir * (30 + Math.random() * 70),
      spin: dir * (180 + Math.random() * 360),
      flip: Math.random() * 360,
      duration: 2.6 + Math.random() * 1.8,
      delay: Math.random() * 0.25,
    };
  });

const FallingPetal = ({ p, onDone }) => (
  <motion.svg
    viewBox="0 0 20 26"
    width={p.size}
    height={p.size * 1.3}
    className="pointer-events-none absolute"
    style={{ left: p.x, top: p.y, marginLeft: -p.size / 2, filter: 'drop-shadow(0 0 4px rgba(96,165,250,0.6))' }}
    initial={{ opacity: 0, x: 0, y: 0, rotate: 0, rotateX: 0, scale: 0.6 }}
    animate={{
      opacity: [0, 1, 1, 0],
      // goyangan kiri-kanan saat jatuh
      x: [0, p.drift * 0.6, p.drift * -0.2, p.drift],
      y: [0, p.fall * 0.3, p.fall * 0.65, p.fall],
      rotate: p.spin,
      rotateX: p.flip,
      scale: 1,
    }}
    transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn', times: [0, 0.35, 0.7, 1] }}
    onAnimationComplete={onDone}
  >
    <defs>
      <linearGradient id={`pg${p.id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={p.color[0]} />
        <stop offset="1" stopColor={p.color[1]} />
      </linearGradient>
    </defs>
    <path d={PETAL_PATH} fill={`url(#pg${p.id})`} />
    <path d="M10 22 C 10 15 10 9 9.5 4" stroke={p.color[1]} strokeWidth="0.6" fill="none" opacity="0.5" />
  </motion.svg>
);

export const BlossomBurst = ({ className = '' }) => {
  const [petals, setPetals] = useState([]);
  const [hinted, setHinted] = useState(false);
  const boxRef = useRef(null);
  const shake = useAnimationControls();

  const drop = useCallback(
    (e) => {
      const box = boxRef.current.getBoundingClientRect();
      // klik keyboard (Enter/Space) tidak punya koordinat → jatuhkan dari tengah
      const x = e.clientX ? e.clientX - box.left : box.width / 2;
      const y = e.clientY ? e.clientY - box.top : box.height * 0.45;
      setPetals((list) => [...list.slice(-60), ...makePetals(x, y, box.height)]);
      setHinted(true);
      shake.start({
        rotate: [0, -2.5, 2, -1.2, 0.6, 0],
        transition: { duration: 0.9, ease: 'easeOut' },
      });
    },
    [shake]
  );

  const remove = (id) => setPetals((list) => list.filter((p) => p.id !== id));

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      <motion.button
        type="button"
        onClick={drop}
        animate={shake}
        style={{ transformOrigin: '75% 5%' }}
        className="block w-full cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue-bright)]"
        aria-label="Klik untuk menjatuhkan kelopak bunga"
      >
        <img
          src="/images/blossom.webp"
          alt="Rangkaian bunga sakura biru"
          width="800"
          height="883"
          draggable="false"
          className="block w-full select-none drop-shadow-[0_0_26px_rgba(59,130,246,0.55)]"
        />
      </motion.button>

      <AnimatePresence>
        {!hinted && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--line)] bg-[#0f1833]/80 px-3 py-1 text-[0.6875rem] text-[var(--muted)] backdrop-blur"
          >
            ✿ klik bunganya
          </motion.span>
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0" style={{ perspective: 600 }}>
        {petals.map((p) => (
          <FallingPetal key={p.id} p={p} onDone={() => remove(p.id)} />
        ))}
      </div>
    </div>
  );
};
