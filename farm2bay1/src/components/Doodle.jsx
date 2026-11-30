import React from 'react';
import { motion } from 'motion/react';

const DOODLES = {
  carrot: [
    'M38 34 Q52 28 62 40 Q68 50 38 90 Q28 92 26 82 Q26 56 38 34Z',
    'M46 32 Q40 14 34 10', 'M52 31 Q54 14 62 8', 'M58 34 Q72 22 82 24',
    'M38 52 L48 56', 'M32 68 L42 72',
  ],
  beet: [
    'M50 32 Q80 32 78 58 Q76 82 50 86 Q24 82 22 58 Q20 32 50 32Z',
    'M50 86 Q52 94 58 97', 'M50 32 Q38 16 30 8', 'M50 32 Q50 14 52 4',
    'M50 32 Q64 18 74 14', 'M30 56 Q36 72 48 76',
  ],
  pumpkin: [
    'M50 30 Q86 28 88 58 Q88 86 50 86 Q12 86 12 58 Q14 28 50 30Z',
    'M50 30 Q34 56 50 86', 'M50 30 Q66 56 50 86',
    'M28 36 Q18 58 30 80', 'M72 36 Q82 58 70 80', 'M50 30 Q48 18 56 12',
  ],
  broccoli: [
    'M28 54 Q10 50 14 34 Q18 22 32 26 Q38 12 54 16 Q68 12 74 28 Q90 28 88 44 Q88 56 72 56',
    'M42 56 L40 90 L60 90 L58 56', 'M28 54 Q50 62 72 56',
    'M40 40 Q46 34 52 40', 'M60 36 Q66 32 70 38',
  ],
  cabbage: [
    'M50 14 Q88 16 88 52 Q88 88 50 88 Q12 88 12 52 Q12 16 50 14Z',
    'M50 88 Q38 52 50 14', 'M30 80 Q36 50 22 30', 'M70 80 Q64 50 78 30', 'M50 56 Q70 54 84 62',
  ],
  mushroom: [
    'M14 54 Q14 18 50 18 Q86 18 86 54Z',
    'M38 54 Q36 80 40 88 H60 Q64 80 62 54',
    'M34 38 h0.1', 'M52 30 h0.1', 'M68 42 h0.1', 'M26 48 h0.1',
  ],
  pear: [
    'M50 18 Q60 20 60 34 Q80 48 76 68 Q72 90 50 90 Q28 90 24 68 Q20 48 40 34 Q40 20 50 18Z',
    'M50 18 Q52 8 58 6', 'M36 62 Q38 74 46 80',
  ],
  banana: [
    'M16 34 Q22 78 72 78 Q88 78 92 62 Q58 70 38 38 Q32 26 22 26 Q14 28 16 34Z',
    'M22 26 L20 16 L28 14 L30 26', 'M30 44 Q44 66 76 70',
  ],
  tomato: [
    'M50 28 Q84 26 86 58 Q86 88 50 88 Q14 88 14 58 Q16 26 50 28Z',
    'M50 28 L38 20 L44 32 L28 36 L42 42', 'M50 28 L62 20 L56 32 L72 36 L58 42',
    'M30 56 Q32 46 40 42',
  ],
  leaf: [
    'M50 94 Q16 74 20 40 Q26 12 50 8 Q74 12 80 40 Q84 74 50 94Z',
    'M50 90 V22', 'M50 66 L34 50', 'M50 54 L66 40', 'M50 76 L36 64',
  ],
  sprout: [
    'M50 88 V40', 'M50 62 Q24 60 22 34 Q48 34 50 62', 'M50 50 Q76 48 78 22 Q52 22 50 50',
    'M24 92 H76',
  ],
  egg: [
    'M50 12 Q78 14 78 58 Q78 90 50 90 Q22 90 22 58 Q22 14 50 12Z',
    'M34 56 Q34 36 44 26',
  ],
  jar: [
    'M28 12 H72 V24 H28Z',
    'M30 24 H70 Q78 30 78 42 V82 Q78 92 68 92 H32 Q22 92 22 82 V42 Q22 30 30 24Z',
    'M32 50 H68 V72 H32Z', 'M40 61 H60',
  ],
  crate: [
    'M14 44 H86 L80 88 H20Z', 'M16 60 H84', 'M18 74 H82',
    'M30 44 Q30 26 42 30', 'M46 44 Q48 22 60 28', 'M62 44 Q66 28 76 34',
  ],
  house: [
    'M12 52 L50 20 L88 52', 'M22 46 V88 H78 V46', 'M42 88 V64 H58 V88',
    'M68 30 V20 H76 V38',
  ],
    city: [
    'M14 88 V40 H40 V88', 'M40 88 V22 H66 V88', 'M66 88 V50 H88 V88', 'M8 88 H92',
    'M24 54 h0.1', 'M24 68 h0.1', 'M52 36 h0.1', 'M52 50 h0.1', 'M52 64 h0.1', 'M77 64 h0.1',
  ],
};

/* White line-art doodle. Pass draw to animate the lines drawing themselves. */
export function Doodle({ name, sw = 3, stroke = '#fff', draw = false, delay = 0, ...p }) {
  const paths = DOODLES[name] || [];
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke={stroke}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      {paths.map((d, i) =>
        draw ? (
          <motion.path
            key={i}
            d={d}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: delay + i * 0.1, ease: 'easeInOut' }}
          />
        ) : (
          <path key={i} d={d} />
        )
      )}
    </svg>
  );
}

export function Mark({ size = 40, ...p }) {
  return <Doodle name="sprout" width={size} height={size} stroke="#c8e66a" sw={4} {...p} />;
}

/* Line-art delivery truck (faces right) */
export const TruckLine = ({ parked = false, stroke = '#fff', ...p }) => (
  <svg
    viewBox="0 0 280 150"
    fill="none"
    stroke={stroke}
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...p}
  >
    <path d="M14 58 H138 V108 H14Z" />
    <path d="M14 74 H138 M14 90 H138" />
    <path d="M140 108 V66 Q140 50 156 48 H196 Q208 48 216 62 L240 78 Q252 82 252 94 V108Z" />
    <path d="M158 56 H192 Q200 56 206 66 L214 76 H158Z" />
    <path d="M30 58 Q30 30 44 34 Q50 46 44 58 M70 58 Q68 24 84 28 Q90 44 84 58 M104 58 Q104 34 118 38 Q122 48 116 58" />
    {[58, 200].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="112" r="18" />
        <g className={parked ? '' : 'wheel'}>
          <path d={`M${cx - 9} 112 H${cx + 9} M${cx} 103 V121`} />
        </g>
      </g>
    ))}
  </svg>
);

const edge = { stroke: '#163c2d', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };

export const TruckArt = ({ parked = false, ...p }) => (
  <svg viewBox="0 0 280 150" {...p}>
    <g className={parked ? '' : 'bounce'}>
      <circle cx="42" cy="52" r="15" fill="#e65b35" {...edge} strokeWidth="3" />
      <circle cx="74" cy="48" r="15" fill="#f08b43" {...edge} strokeWidth="3" />
      <circle cx="106" cy="52" r="15" fill="#e5b844" {...edge} strokeWidth="3" />
      <path d="M56 56 Q50 28 62 18 Q70 34 64 56Z" fill="#78be21" {...edge} strokeWidth="3" />
      <path d="M90 56 Q86 30 98 22 Q104 38 100 56Z" fill="#488e45" {...edge} strokeWidth="3" />
      <rect x="14" y="58" width="128" height="48" rx="4" fill="#b84a2e" {...edge} />
      <path d="M16 74 H140 M16 90 H140" stroke="#163c2d" strokeWidth="3" opacity=".4" />
      <path d="M140 108 V66 Q140 50 156 48 H196 Q208 48 216 62 L240 78 Q252 82 252 94 V108Z" fill="#d85c3c" {...edge} />
      <path d="M158 56 H192 Q200 56 206 66 L214 76 H158Z" fill="#e3e8c9" {...edge} strokeWidth="3" />
      <rect x="242" y="100" width="16" height="8" rx="2" fill="#f4eedc" {...edge} strokeWidth="3" />
      <circle cx="246" cy="90" r="5" fill="#e5b844" stroke="#163c2d" strokeWidth="3" />
      {[58, 200].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="112" r="20" fill="#163c2d" {...edge} />
          <g className={parked ? '' : 'wheel'}>
            <circle cx={cx} cy="112" r="10" fill="#f4eedc" />
            <path d={`M${cx - 10} 112 H${cx + 10} M${cx} 102 V122`} stroke="#163c2d" strokeWidth="3" />
          </g>
        </g>
      ))}
    </g>
  </svg>
);