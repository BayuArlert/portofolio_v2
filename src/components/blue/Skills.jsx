import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Brain, LayoutTemplate, Server, Wrench } from 'lucide-react';
import { skillGroups } from '../../data/portfolio';
import { Blossom, FallingPetals } from './Decor';
import { SectionTitle, useMedia, rnd } from './shared';

/* ─────────────────────────────────────────────────────────────
   Pohon sakura: dahan menggambar dirinya dari batang, lalu tiap
   skill mekar sebagai bunga. Posisi dihitung dari skillGroups,
   jadi menambah / menghapus skill cukup di data/portfolio.js.
   Layar kecil memakai sulur vertikal.
   ───────────────────────────────────────────────────────────── */
const skillIcons = { layout: LayoutTemplate, server: Server, brain: Brain, wrench: Wrench };

const W = 1064;
const H = 690;
// empat dahan: kiri-atas, kanan-atas, kiri-bawah, kanan-bawah
const SLOTS = [
  { left: true, y: 165, root: 290 },
  { left: false, y: 165, root: 300 },
  { left: true, y: 455, root: 575 },
  { left: false, y: 455, root: 585 },
];
const TRUNK = 'M536 690 C 518 600 552 500 528 400 C 512 325 548 230 532 120';
const TITLE_W = 176;

const bez = (a, b, c, d, t) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

const buildBranch = (group, gi) => {
  const s = SLOTS[gi];
  const mir = (x) => (s.left ? x : W - x); // dihitung untuk sisi kiri, lalu dicerminkan
  const P = [[530, s.root], [455, s.root - 85], [350, s.y + 12], [TITLE_W - 6, s.y]];
  const at = (t) => [0, 1].map((k) => bez(P[0][k], P[1][k], P[2][k], P[3][k], t));
  const d = `M${mir(P[0][0])} ${P[0][1]} C ${mir(P[1][0])} ${P[1][1]} ${mir(P[2][0])} ${P[2][1]} ${mir(P[3][0])} ${P[3][1]}`;

  const topN = Math.ceil(group.items.length / 2);
  const items = group.items.map((name, i) => {
    const top = i < topN;
    const n = top ? topN : group.items.length - topN;
    const k = top ? i : i - topN;
    // baris bawah digeser keluar karena pangkal dahan melengkung turun di dekat batang
    const x0 = 62;
    const x1 = top ? 420 : 360;
    const x = n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * k) / (n - 1);
    const y = s.y + (top ? -88 : 70) + (rnd(i + gi * 9, 3) - 0.5) * 18;
    const t = Math.min(0.97, Math.max(0.2, (500 - x) / 340));
    const [bx, by] = at(t);
    return {
      name,
      x: mir(x),
      y,
      twig: `M${mir(bx)} ${by} Q ${mir(x + 14)} ${(by + y) / 2} ${mir(x)} ${y}`,
      delay: 1.0 + gi * 0.15 + (1 - x / 520) * 0.9,
      size: 34 + rnd(i + gi * 7, 5) * 10,
    };
  });
  // kuncup hiasan di sepanjang dahan
  const buds = [0.3, 0.44, 0.57, 0.7, 0.83].map((t, i) => {
    const [x, y] = at(t);
    return { x: mir(x + (rnd(i + gi * 5, 11) - 0.5) * 16), y: y + (i % 2 ? 9 : -9), s: 13 + Math.round(rnd(i + gi * 5, 12) * 8), delay: 0.8 + gi * 0.15 + t * 0.9 };
  });
  return { ...group, ...s, d, items, buds, title: { x: mir(TITLE_W / 2), y: s.y }, delay: 0.5 + gi * 0.15 };
};

const BRANCHES = skillGroups.slice(0, 4).map(buildBranch);

// kuncup kecil hiasan di sekitar puncak batang
const BUDS = [
  { x: 532, y: 112, s: 46 }, { x: 500, y: 136, s: 24 }, { x: 566, y: 140, s: 28 },
  { x: 545, y: 205, s: 20 }, { x: 516, y: 420, s: 22 }, { x: 545, y: 500, s: 18 },
];

const draw = (delay, duration) => ({
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { pathLength: { delay, duration, ease: 'easeInOut' }, opacity: { delay, duration: 0.05 } } },
});
const bloom = (delay) => ({
  hidden: { scale: 0, rotate: -120, opacity: 0 },
  show: { scale: 1, rotate: 0, opacity: 1, transition: { delay, type: 'spring', stiffness: 170, damping: 13 } },
});
const label = (delay) => ({
  hidden: { opacity: 0, y: -6 },
  show: { opacity: 1, y: 0, transition: { delay, duration: 0.4 } },
});

const GroupTitle = ({ g, on, onToggle }) => {
  const Icon = skillIcons[g.icon];
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onToggle}
      className="pf-group-title inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(96,165,250,0.45)] bg-[#0f1a3a] px-3 py-2 text-[0.8125rem] font-bold text-[var(--text)] cursor-pointer"
    >
      <Icon size="0.9375rem" className="text-[var(--sky)]" /> {g.title}
    </button>
  );
};

const SkillTree = () => {
  const still = useReducedMotion();
  const [pinned, setPinned] = useState(null); // dari klik
  const root = useRef(null);
  const now = useRef(null);
  // Sorotan ditulis langsung ke class, bukan state: hover tidak merender ulang ±100 elemen animasi
  const paint = (active) => {
    if (active === now.current) return;
    now.current = active;
    root.current.querySelectorAll('[data-g]').forEach((el) => {
      const on = Number(el.dataset.g) === active;
      el.classList.toggle('is-on', active !== null && on);
      el.classList.toggle('is-off', active !== null && !on);
    });
  };
  // tunggu sebentar: mouse yang hanya lewat tidak memicu apa-apa
  const timer = useRef(0);
  const setHover = (gi) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => paint(gi ?? pinned), gi === null ? 60 : 130);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const toggle = (gi) => {
    clearTimeout(timer.current);
    const next = pinned === gi ? null : gi;
    setPinned(next);
    paint(next);
  };
  /* Satu hitungan posisi untuk seluruh pohon (bukan 22 bunga yang masing-masing mendeteksi mouse):
     kuadran menentukan kelompok, bunga terdekat dalam radius ikut berputar. */
  const spinning = useRef(null);
  const spin = (li) => {
    if (li === spinning.current) return;
    spinning.current?.classList.remove('is-spin');
    li?.classList.add('is-spin');
    spinning.current = li;
  };
  const queued = useRef(0);
  const track = (e) => {
    if (e.pointerType !== 'mouse' || queued.current) return;
    const { clientX, clientY } = e;
    queued.current = requestAnimationFrame(() => {
      queued.current = 0;
      const box = root.current.getBoundingClientRect();
      const x = ((clientX - box.left) / box.width) * W;
      const y = ((clientY - box.top) / box.height) * H;
      setHover(SLOTS.findIndex((sl) => sl.left === x < W / 2 && (sl.y < H / 2) === y < 310));
      let best = null;
      let dist = 46;
      BRANCHES.forEach((br, gi) =>
        br.items.forEach((it, i) => {
          const d = Math.hypot(it.x - x, it.y + 12 - y);
          if (d < dist) {
            dist = d;
            best = [gi, i];
          }
        })
      );
      spin(best && root.current.querySelector(`div[data-g="${best[0]}"] li:nth-child(${best[1] + 1})`));
    });
  };
  useEffect(() => () => cancelAnimationFrame(queued.current), []);

  const pct = (x, y) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

  return (
    <motion.div
      ref={root}
      className="pf-tree relative mx-auto mt-8 w-full"
      style={{ aspectRatio: `${W} / ${H}` }}
      initial={still ? 'show' : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      onPointerMove={track}
      onPointerLeave={() => {
        cancelAnimationFrame(queued.current);
        queued.current = 0;
        setHover(null);
        spin(null);
      }}
    >
      <FallingPetals count={8} />
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round" aria-hidden="true">
        <defs>
          <linearGradient id="bark" gradientUnits="userSpaceOnUse" x1="0" y1={H} x2="0" y2="100">
            <stop offset="0" stopColor="#16265a" />
            <stop offset="0.6" stopColor="#24408f" />
            <stop offset="1" stopColor="#3b6fd8" />
          </linearGradient>
        </defs>
        {BRANCHES.map((b, gi) => (
          <g key={b.title.x + b.y} className="pf-tree-part" data-g={gi}>
            {b.items.map((it) => (
              <motion.path key={it.name} d={it.twig} stroke="#4c7fe0" strokeWidth="2.2" variants={draw(it.delay - 0.35, 0.4)} />
            ))}
            <motion.path d={b.d} stroke="#2c50ad" strokeWidth="7" variants={draw(b.delay, 1.1)} />
            <motion.path d={b.d} stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="1.5" variants={draw(b.delay + 0.1, 1.1)} />
          </g>
        ))}
        <motion.path d={TRUNK} stroke="url(#bark)" strokeWidth="15" variants={draw(0, 1)} />
        <motion.path d="M536 690 C 518 600 552 500 528 400" stroke="url(#bark)" strokeWidth="24" variants={draw(0, 0.6)} />
        <motion.path d={TRUNK} stroke="#93c5fd" strokeOpacity="0.28" strokeWidth="2" variants={draw(0.15, 1)} />
      </svg>

      {BUDS.map((b, i) => (
        <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(b.x, b.y)}>
          <motion.span className="block" variants={bloom(1 + i * 0.12)}><Blossom size={b.s} /></motion.span>
        </span>
      ))}

      {BRANCHES.map((b, gi) => (
        <div key={skillGroups[gi].title} className="pf-tree-part" data-g={gi} role="group" aria-label={skillGroups[gi].title}>
          <span className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={pct(b.title.x, b.title.y)}>
            <motion.span className="block" variants={label(b.delay + 0.9)}>
              <GroupTitle g={skillGroups[gi]} on={pinned === gi} onToggle={() => toggle(gi)} />
            </motion.span>
          </span>
          {b.buds.map((bud, i) => (
            <span key={i} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={pct(bud.x, bud.y)} aria-hidden="true">
              <motion.span className="block" variants={bloom(bud.delay)}><Blossom size={bud.s} /></motion.span>
            </span>
          ))}
          <ul>
            {b.items.map((it) => (
              <li
                key={it.name}
                className="pf-flower pointer-events-none absolute flex w-max -translate-x-1/2 flex-col items-center"
                style={{ ...pct(it.x, it.y), marginTop: `${-it.size / 32}rem` }}
              >
                <motion.span className="block" variants={bloom(it.delay)}>
                  <span className="pf-flower-spin block"><Blossom size={Math.round(it.size)} /></span>
                </motion.span>
                <motion.span className="pf-tag pf-flower-label mt-1" variants={label(it.delay + 0.15)}>{it.name}</motion.span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </motion.div>
  );
};

/* ───────── Sulur vertikal (HP & tablet) ───────── */
const SkillVine = () => {
  const still = useReducedMotion();
  return (
    <div className="relative mt-10 space-y-10 pl-9 sm:pl-12">
      {skillGroups.map((g, gi) => {
        const Icon = skillIcons[g.icon];
        return (
          <motion.div
            key={g.title}
            className="relative"
            initial={still ? 'show' : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.span
              aria-hidden="true"
              className={`absolute -left-7 top-0 w-[0.3125rem] origin-top rounded-full bg-gradient-to-b from-[#3b6fd8] to-[#1b3275] sm:-left-9 ${
                gi === skillGroups.length - 1 ? 'bottom-0' : '-bottom-10'
              }`}
              variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1, ease: 'easeInOut' } } }}
            />
            <span className="absolute -left-[2.3125rem] top-0 sm:-left-[2.8125rem]" aria-hidden="true">
              <motion.span className="block" variants={bloom(0.25)}><Blossom size={24} /></motion.span>
            </span>
            <h3 className="flex items-center gap-2 text-sm font-bold">
              <Icon size="1rem" className="text-[var(--sky)]" /> {g.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-3">
              {g.items.map((s, i) => (
                <li key={s} className="flex items-center gap-1.5">
                  <motion.span className="block" variants={bloom(0.35 + i * 0.09)}><Blossom size={20} /></motion.span>
                  <motion.span className="pf-tag" variants={label(0.45 + i * 0.09)}>{s}</motion.span>
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
};

export const Skills = () => {
  const wide = useMedia('(min-width: 1120px)');
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="pf-container">
        <SectionTitle title="My" highlight="Skills" subtitle="Tools & technologies I work with" />
        {wide ? <SkillTree /> : <SkillVine />}
      </div>
    </section>
  );
};
