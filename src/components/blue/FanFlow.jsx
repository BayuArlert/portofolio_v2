import { useRef } from 'react';
import { easeIn, easeInOut, easeOut, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { about } from '../../data/portfolio';
import { HangingFan, PETAL_PATH, PETAL_COLORS } from './Art';
import { Reveal, SectionTitle, rnd, useMedia } from './shared';
import { Certificates } from './Sections';

/* ─────────────────────────────────────────────────────────────
   Transisi About → Certificates.
   Layar besar: About ditahan (sticky) dan seluruh gerakan mengikuti
   progres scroll 0..1, jadi bisa berhenti atau mundur kapan saja.
   Layar kecil: tidak ditahan, kipas hanya mengibas saat dilewati.
   prefers-reduced-motion: scroll biasa.
   ───────────────────────────────────────────────────────────── */

const PIN_VH = 190; // jarak scroll selama About ditahan (dalam vh)

// tahapan:        diam  ancang  kibas1 balik  kibas2 terangkat
const FLAP_AT =   [0.16, 0.36,   0.47,  0.57,  0.68,  0.8];
const FLAP_ROT =  [0,    -24,    28,    -18,   34,    22];
const FLAP_YAW =  [0,    38,     -42,   34,    -46,   -20];
const FLAP_EASE = [easeInOut, easeIn, easeInOut, easeIn, easeOut];
// rumbai tertinggal: ekstremnya datang sedikit setelah badan kipas
const LAG_AT =    [0.16, 0.39,   0.5,   0.6,   0.71,  0.82];
const LAG_ROT =   ['0deg', '16deg', '-30deg', '24deg', '-34deg', '0deg'];

/* ───────── Isi About ───────── */
const AboutText = () => (
  <>
    <SectionTitle eyebrow="Get to know me" title="About" highlight="Me" align="left" />
    <Reveal delay={0.1}>
      <p className="mt-5 text-[0.875rem] leading-relaxed text-[#c7d2ea]">{about.paragraph}</p>
    </Reveal>
    <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
      {about.stats.map((s, i) => (
        <Reveal key={s.label} delay={0.15 + i * 0.07}>
          <p className="text-2xl font-extrabold text-blue-neon">{s.value}</p>
          <p className="text-[0.75rem] text-[var(--muted)]">{s.label}</p>
        </Reveal>
      ))}
    </div>
  </>
);

const AboutCards = () => (
  <>
    {about.cards.map((c, i) => (
      <Reveal key={c.title} delay={0.2 + i * 0.1}>
        <div className="pf-card p-5">
          <h3 className="mb-2 text-sm font-bold text-[var(--blue-bright)]">{c.title}</h3>
          <p className="text-[0.8125rem] leading-relaxed text-[#c7d2ea]">{c.text}</p>
        </div>
      </Reveal>
    ))}
  </>
);

const GRID = 'pf-container grid items-center gap-10 lg:grid-cols-[1fr_1.2fr_0.95fr]';

/* ───────── Angin & kelopak (posisi tetap, bukan acak per render) ───────── */
const WIND_PETALS = Array.from({ length: 20 }, (_, i) => {
  const wave = i % 2; // separuh ikut kibasan 1, separuh kibasan 2
  const start = (wave ? 0.6 : 0.39) + rnd(i, 1) * 0.08;
  return {
    start,
    end: start + 0.18 + rnd(i, 2) * 0.12,
    top: 12 + rnd(i, 3) * 70,
    from: 30 + rnd(i, 4) * 25,
    rise: (rnd(i, 5) - 0.6) * 40,
    size: 12 + rnd(i, 6) * 14,
    spin: 200 + rnd(i, 7) * 500,
    color: PETAL_COLORS[i % PETAL_COLORS.length],
  };
});

const WindPetal = ({ p, i, progress }) => {
  const range = [p.start, p.end];
  const x = useTransform(progress, range, [`${p.from}vw`, '112vw']);
  const y = useTransform(progress, range, ['0vh', `${p.rise}vh`]);
  const rotate = useTransform(progress, range, [0, p.spin]);
  const opacity = useTransform(progress, [p.start, p.start + 0.03, p.end - 0.03, p.end], [0, 1, 1, 0]);
  return (
    <motion.svg
      viewBox="0 0 20 26"
      width={p.size}
      height={p.size * 1.3}
      className="absolute left-0"
      style={{ top: `${p.top}%`, x, y, rotate, opacity }}
    >
      <defs>
        <linearGradient id={`wp${i}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.color[0]} />
          <stop offset="1" stopColor={p.color[1]} />
        </linearGradient>
      </defs>
      <path d={PETAL_PATH} fill={`url(#wp${i})`} />
    </motion.svg>
  );
};

const GUSTS = [
  { at: 0.39, top: 24, w: 34 },
  { at: 0.41, top: 44, w: 46 },
  { at: 0.4, top: 66, w: 30 },
  { at: 0.6, top: 18, w: 40 },
  { at: 0.61, top: 37, w: 52 },
  { at: 0.63, top: 55, w: 44 },
  { at: 0.62, top: 76, w: 34 },
];

const Gust = ({ g, i, progress }) => {
  const x = useTransform(progress, [g.at, g.at + 0.17], ['34vw', '105vw']);
  const scaleX = useTransform(progress, [g.at, g.at + 0.08, g.at + 0.17], [0.3, 1, 0.8]);
  const opacity = useTransform(progress, [g.at, g.at + 0.05, g.at + 0.11, g.at + 0.17], [0, 1, 0.85, 0]);
  return (
    <motion.svg
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      className="absolute left-0 h-10"
      style={{ top: `${g.top}%`, width: `${g.w}vw`, x, scaleX, opacity, originX: 0 }}
    >
      <defs>
        <linearGradient id={`gust${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0">
          <stop offset="0" stopColor="#7dd3fc" stopOpacity="0" />
          <stop offset="0.6" stopColor="#7dd3fc" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 26 C 90 4 170 38 260 18 S 370 10 400 20" fill="none" stroke={`url(#gust${i})`} strokeWidth="3" vectorEffect="non-scaling-stroke" />
      <path d="M60 36 C 140 20 210 40 290 30 S 370 24 400 30" fill="none" stroke={`url(#gust${i})`} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </motion.svg>
  );
};

/* ───────── Versi ditahan (layar besar) ───────── */
const PinnedFlow = () => {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // kipas
  const swing = useTransform(p, [0.1, 0.22], [1, 0]);
  const rotate = useTransform(p, FLAP_AT, FLAP_ROT, { ease: FLAP_EASE });
  const rotateY = useTransform(p, FLAP_AT, FLAP_YAW, { ease: FLAP_EASE });
  const lag = useTransform(p, LAG_AT, LAG_ROT);
  const scale = useTransform(p, [0.16, 0.36, 0.68, 0.82], [1, 1.22, 1.28, 1.1]);
  const fanY = useTransform(p, [0.66, 0.82], ['0vh', '-45vh'], { ease: (t) => t * t });
  const fanOpacity = useTransform(p, [0.7, 0.82], [1, 0]);

  // teks & kartu tersapu ke kanan oleh kibasan pertama
  const textX = useTransform(p, [0.4, 0.54], [0, 260], { ease: (t) => t * t });
  const textOpacity = useTransform(p, [0.24, 0.35, 0.5], [1, 0.3, 0]);
  const cardsX = useTransform(p, [0.38, 0.52], [0, 420], { ease: (t) => t * t });
  const cardsRot = useTransform(p, [0.38, 0.52], [0, 9]);
  const cardsOpacity = useTransform(p, [0.24, 0.36, 0.5], [1, 0.6, 0]);
  // yang sudah tersapu tidak boleh bisa difokus / diklik
  const visibility = useTransform(p, (v) => (v > 0.55 ? 'hidden' : 'visible'));

  return (
    <>
      <section id="about" ref={ref} data-fan-stage data-scroll-offset="0" className="relative" style={{ height: `${100 + PIN_VH}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-16">
          <div className={GRID}>
            <motion.div style={{ x: textX, opacity: textOpacity, visibility }}>
              <AboutText />
            </motion.div>

            <motion.div
              className="relative z-10 mx-auto w-full max-w-[26.25rem]"
              style={{ y: fanY, opacity: fanOpacity, '--swing': swing, '--lag': lag }}
            >
              <motion.div
                className="pf-fan-flap"
                style={{ rotate, rotateY, scale, transformPerspective: 900 }}
              >
                <Reveal delay={0.15}>
                  <HangingFan />
                </Reveal>
              </motion.div>
            </motion.div>

            <motion.div className="space-y-5" style={{ x: cardsX, rotate: cardsRot, opacity: cardsOpacity, visibility }}>
              <AboutCards />
            </motion.div>
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
            {GUSTS.map((g, i) => <Gust key={i} g={g} i={i} progress={p} />)}
            {WIND_PETALS.map((w, i) => <WindPetal key={i} p={w} i={i} progress={p} />)}
          </div>
        </div>
      </section>
      {/* naik menutupi panggung About selama 100vh terakhir */}
      <Certificates progress={p} style={{ marginTop: '-100vh', minHeight: '100vh' }} />
    </>
  );
};

/* ───────── Versi biasa (HP / layar pendek / kurangi gerakan) ───────── */
const PlainFlow = ({ still }) => {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['center 65%', 'end 22%'] });
  const at = [0, 0.2, 0.38, 0.54, 0.72, 0.95];
  const rotate = useTransform(p, at, [0, -16, 20, -12, 18, 0]);
  const rotateY = useTransform(p, at, [0, 30, -36, 28, -32, 0]);
  const swing = useTransform(p, [0, 0.12], [1, 0]);
  const lag = useTransform(p, [0, 0.24, 0.42, 0.58, 0.76, 1], ['0deg', '12deg', '-24deg', '18deg', '-22deg', '0deg']);

  return (
    <>
      <section id="about" className="relative overflow-x-clip py-20 sm:py-28">
        <div className={GRID}>
          <div><AboutText /></div>
          <motion.div
            ref={ref}
            className="relative mx-auto w-full max-w-[26.25rem]"
            style={still ? undefined : { '--swing': swing, '--lag': lag }}
          >
            <motion.div className="pf-fan-flap" style={still ? undefined : { rotate, rotateY, transformPerspective: 900 }}>
              <Reveal delay={0.15}>
                <HangingFan />
              </Reveal>
            </motion.div>
          </motion.div>
          <div className="space-y-5"><AboutCards /></div>
        </div>
      </section>
      <Certificates />
    </>
  );
};

export const AboutCertificates = () => {
  const roomy = useMedia('(min-width: 1024px) and (min-height: 640px) and (min-aspect-ratio: 6/5)');
  const still = useReducedMotion();
  return roomy && !still ? <PinnedFlow /> : <PlainFlow still={still} />;
};
