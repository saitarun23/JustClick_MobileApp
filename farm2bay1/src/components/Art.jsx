import React from 'react';
import { motion } from 'motion/react';

const S = '#28533b';
const sw = { stroke: S, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };

/* ---------- PRODUCE ---------- */
export const Tomato = (p) => (
  <svg viewBox="0 0 100 100" {...p}>
    <circle cx="50" cy="58" r="34" fill="#e65b35" {...sw} />
    <path d="M50 26 L36 18 L42 30 L26 34 L40 40 L60 40 L74 34 L58 30 L64 18Z" fill="#488e45" {...sw} strokeWidth="3" />
    <path d="M32 56 Q34 46 42 42" fill="none" stroke="#fff8e9" strokeWidth="4" strokeLinecap="round" opacity=".6" />
  </svg>
);

export const Carrot = (p) => (
  <svg viewBox="0 0 100 100" {...p}>
    <path d="M44 30 Q30 18 24 6 Q40 10 48 24Z" fill="#488e45" {...sw} strokeWidth="3" />
    <path d="M52 28 Q54 12 64 4 Q66 18 58 30Z" fill="#6f9e35" {...sw} strokeWidth="3" />
    <path d="M56 32 Q70 22 84 24 Q78 36 62 38Z" fill="#488e45" {...sw} strokeWidth="3" />
    <path d="M36 34 Q54 24 68 40 Q76 52 34 94 Q22 98 18 86 Q16 56 36 34Z" fill="#f08b43" {...sw} />
    <path d="M40 52 L52 56 M32 68 L44 72 M44 40 L54 44" stroke={S} strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

export const Spinach = (p) => (
  <svg viewBox="0 0 100 100" {...p}>
    <path d="M50 94 Q16 74 20 40 Q26 12 50 8 Q74 12 80 40 Q84 74 50 94Z" fill="#6f9e35" {...sw} />
    <path d="M50 90 V22 M50 66 L34 50 M50 54 L66 40 M50 76 L36 64 M50 68 L66 56" fill="none" stroke="#a7ce67" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const Banana = (p) => (
  <svg viewBox="0 0 100 100" {...p}>
    <path d="M16 34 Q22 78 72 78 Q88 78 92 62 Q58 70 38 38 Q32 26 22 26 Q14 28 16 34Z" fill="#e5b844" {...sw} />
    <path d="M22 26 L20 16 L28 14 L30 26Z" fill="#6f9e35" {...sw} strokeWidth="3" />
    <path d="M30 44 Q44 66 76 70" fill="none" stroke="#fff8e9" strokeWidth="3.5" strokeLinecap="round" opacity=".55" />
  </svg>
);

export const Orange = (p) => (
  <svg viewBox="0 0 100 100" {...p}>
    <circle cx="50" cy="56" r="34" fill="#f08b43" {...sw} />
    <path d="M50 22 Q54 8 70 10 Q68 24 50 24Z" fill="#488e45" {...sw} strokeWidth="3" />
    <path d="M30 52 Q32 42 40 38" fill="none" stroke="#fff8e9" strokeWidth="4" strokeLinecap="round" opacity=".6" />
    <circle cx="42" cy="68" r="1.6" fill={S} />
    <circle cx="58" cy="62" r="1.6" fill={S} />
    <circle cx="64" cy="76" r="1.6" fill={S} />
  </svg>
);

export const Egg = (p) => (
  <svg viewBox="0 0 100 100" {...p}>
    <path d="M50 10 Q78 12 78 58 Q78 90 50 90 Q22 90 22 58 Q22 12 50 10Z" fill="#f3d6b0" {...sw} />
    <path d="M34 56 Q34 36 44 26" fill="none" stroke="#fff8e9" strokeWidth="4" strokeLinecap="round" opacity=".7" />
  </svg>
);

export const Jar = (p) => (
  <svg viewBox="0 0 100 100" {...p}>
    <rect x="26" y="10" width="48" height="14" rx="4" fill="#78be21" {...sw} />
    <path d="M28 24 H72 Q80 30 80 42 V82 Q80 92 70 92 H30 Q20 92 20 82 V42 Q20 30 28 24Z" fill="#e3e8c9" {...sw} />
    <rect x="30" y="46" width="40" height="26" rx="3" fill="#fffaf0" stroke={S} strokeWidth="3" />
    <path d="M40 59 H60 M44 66 H56" stroke="#d85c3c" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="38" cy="36" rx="5" ry="3" fill="#488e45" />
    <ellipse cx="62" cy="82" rx="5" ry="3" fill="#488e45" />
  </svg>
);

export const ART = {
  tomato: Tomato, carrot: Carrot, spinach: Spinach,
  banana: Banana, orange: Orange, egg: Egg, jar: Jar,
};
export const Produce = ({ name, ...p }) => {
  const C = ART[name];
  return C ? <C {...p} /> : null;
};

/* ---------- STRIPED AWNING ---------- */
export const Awning = ({ n = 8, a = '#488e45', b = '#a7ce67', ...p }) => {
  const w = 20, h = 34;
  return (
    <svg viewBox={`0 0 ${n * w} ${h + 8}`} preserveAspectRatio="none" {...p}>
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${i * w} 0 H${(i + 1) * w} V${h} A${w / 2} 8 0 0 1 ${i * w} ${h}Z`}
          fill={i % 2 ? b : a}
        />
      ))}
    </svg>
  );
};

/* ---------- DELIVERY TRUCK (faces right) ---------- */
export const TruckArt = ({ parked = false, ...p }) => (
  <svg viewBox="0 0 280 150" {...p}>
    <ellipse cx="140" cy="136" rx="118" ry="6" fill="#163c2d" opacity=".18" />
    <g className={parked ? '' : 'bounce'}>
      <circle cx="42" cy="52" r="15" fill="#e65b35" {...sw} strokeWidth="3" />
      <circle cx="74" cy="48" r="15" fill="#f08b43" {...sw} strokeWidth="3" />
      <circle cx="106" cy="52" r="15" fill="#e5b844" {...sw} strokeWidth="3" />
      <path d="M56 56 Q50 28 62 18 Q70 34 64 56Z" fill="#78be21" {...sw} strokeWidth="3" />
      <path d="M90 56 Q86 30 98 22 Q104 38 100 56Z" fill="#488e45" {...sw} strokeWidth="3" />
      <rect x="14" y="58" width="128" height="48" rx="4" fill="#b84a2e" {...sw} />
      <path d="M16 74 H140 M16 90 H140" stroke="#163c2d" strokeWidth="3" opacity=".4" />
      <path d="M140 108 V66 Q140 50 156 48 H196 Q208 48 216 62 L240 78 Q252 82 252 94 V108Z" fill="#d85c3c" {...sw} />
      <path d="M158 56 H192 Q200 56 206 66 L214 76 H158Z" fill="#e3e8c9" {...sw} strokeWidth="3" />
      <rect x="242" y="100" width="16" height="8" rx="2" fill="#f4eedc" {...sw} strokeWidth="3" />
      <circle cx="246" cy="90" r="5" fill="#e5b844" stroke={S} strokeWidth="3" />
      <circle cx="176" cy="94" r="10" fill="#78be21" {...sw} strokeWidth="3" />
      <path d="M176 99 V91 M176 95 Q172 92 170 91 M176 94 Q180 90 182 90" stroke="#1d4936" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {[58, 200].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="112" r="20" fill="#163c2d" {...sw} />
          <g className={parked ? '' : 'wheel'}>
            <circle cx={cx} cy="112" r="10" fill="#f4eedc" />
            <path d={`M${cx - 10} 112 H${cx + 10} M${cx} 102 V122`} stroke="#163c2d" strokeWidth="3" />
          </g>
        </g>
      ))}
    </g>
  </svg>
);

/* ---------- HERO MARKET STALL ---------- */
const Pop = ({ d, children }) => (
  <motion.g
    initial={{ y: -50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ type: 'spring', stiffness: 130, damping: 11, delay: d }}
  >
    {children}
  </motion.g>
);

export const Stall = () => (
  <svg viewBox="0 0 640 500" className="stall-art" role="img" aria-label="Farm market stall">
    <ellipse cx="320" cy="482" rx="296" ry="12" fill="#163c2d" opacity=".14" />

    {/* posts */}
    <rect x="78" y="100" width="12" height="250" fill="#b84a2e" {...sw} strokeWidth="3" />
    <rect x="550" y="100" width="12" height="250" fill="#b84a2e" {...sw} strokeWidth="3" />

    {/* awning */}
    <rect x="52" y="22" width="536" height="14" rx="7" fill="#163c2d" />
    <g className="awning-sway">
      <Awning n={8} x={60} y={30} width={520} height={94} />
    </g>

    {/* hanging goods */}
    <g className="swing d2">
      <line x1="316" y1="112" x2="316" y2="136" stroke={S} strokeWidth="3" />
      <Spinach x="292" y="134" width="48" height="58" />
    </g>
    <g className="swing d3">
      <line x1="368" y1="112" x2="368" y2="136" stroke={S} strokeWidth="3" />
      <Spinach x="344" y="134" width="48" height="58" />
    </g>
    <g className="swing">
      <line x1="483" y1="112" x2="483" y2="132" stroke={S} strokeWidth="3" />
      <Banana x="455" y="128" width="58" height="58" />
    </g>

    {/* counter */}
    <rect x="50" y="344" width="540" height="130" rx="6" fill="#b84a2e" {...sw} />
    <rect x="44" y="330" width="552" height="22" rx="6" fill="#d85c3c" {...sw} />
    <path d="M58 392 H582 M58 424 H582 M58 456 H582" stroke="#163c2d" strokeWidth="3" opacity=".3" />

    {/* basket 1: carrots */}
    <Pop d={0.3}><Carrot x="88" y="204" width="76" height="76" /></Pop>
    <Pop d={0.4}><Carrot x="124" y="194" width="76" height="76" /></Pop>
    <Pop d={0.5}><Carrot x="156" y="204" width="76" height="76" /></Pop>
    <path d="M84 336 Q80 272 154 266 Q228 272 224 336Z" fill="#e9b64e" {...sw} />
    <path d="M90 296 H218 M86 316 H222" stroke={S} strokeWidth="3" opacity=".4" />

    {/* basket 2: spinach */}
    <Pop d={0.6}><Spinach x="262" y="206" width="84" height="84" /></Pop>
    <Pop d={0.7}><Spinach x="296" y="194" width="84" height="84" /></Pop>
    <Pop d={0.8}><Spinach x="322" y="208" width="72" height="72" /></Pop>
    <path d="M254 336 Q250 272 322 266 Q394 272 390 336Z" fill="#e9b64e" {...sw} />
    <path d="M260 296 H384 M256 316 H388" stroke={S} strokeWidth="3" opacity=".4" />

    {/* tomato pile */}
    <Pop d={0.9}><Tomato x="432" y="238" width="60" height="60" /></Pop>
    <Pop d={1.0}><Tomato x="480" y="238" width="60" height="60" /></Pop>
    <Pop d={1.1}><Tomato x="410" y="284" width="62" height="62" /></Pop>
    <Pop d={1.2}><Tomato x="456" y="284" width="62" height="62" /></Pop>
    <Pop d={1.3}><Tomato x="502" y="284" width="62" height="62" /></Pop>

    {/* sign with sprout icon */}
    <path d="M286 376 L320 350 L354 376" fill="none" stroke={S} strokeWidth="3" />
    <rect x="250" y="376" width="140" height="62" rx="8" fill="#fffaf0" {...sw} />
    <g transform="translate(320 410)">
      <path d="M0 14 V-8" stroke="#1d4936" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 4 Q-18 4 -18 -10 Q0 -10 0 4Z" fill="#78be21" stroke="#1d4936" strokeWidth="3" strokeLinejoin="round" />
      <path d="M0 -2 Q18 -2 18 -16 Q0 -16 0 -2Z" fill="#488e45" stroke="#1d4936" strokeWidth="3" strokeLinejoin="round" />
    </g>
  </svg>
);