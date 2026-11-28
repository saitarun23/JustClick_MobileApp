import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sprout, Package, Truck, Home } from 'lucide-react';
import { TruckArt } from './Art.jsx';
import '../styles/Journey.css';

const STOPS = [
  { icon: Sprout, label: 'Farm', at: 0 },
  { icon: Package, label: 'Pack', at: 0.34 },
  { icon: Truck, label: 'Ride', at: 0.67 },
  { icon: Home, label: 'Door', at: 1 },
];

const Building = ({ x, w, h, i }) => {
  const cols = Math.floor(w / 26);
  const rows = Math.floor(h / 34);
  const cells = Array.from({ length: cols * rows }, (_, k) => ({ r: Math.floor(k / cols), c: k % cols }));
  return (
    <g>
      <rect x={x} y={400 - h} width={w} height={h} fill={i % 2 ? '#163c2d' : '#1d4936'} />
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={x + 10 + c * 24}
          y={400 - h + 14 + r * 30}
          width="10" height="14" rx="2" fill="#f4eedc"
          opacity={(r + c + i) % 3 ? 0.85 : 0.25}
        />
      ))}
    </g>
  );
};

function Scene() {
  const buildings = [[770, 64, 150], [844, 56, 214], [908, 78, 128], [1000, 60, 248], [1070, 104, 176]];
  return (
    <svg viewBox="0 0 1200 520" className="j-scene" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" x2="1">
          <stop offset="0" stopColor="#f4eedc" />
          <stop offset=".55" stopColor="#e3e8c9" />
          <stop offset="1" stopColor="#d6e3ce" />
        </linearGradient>
      </defs>
      <rect width="1200" height="520" fill="url(#sky)" />

      {/* sun */}
      <circle cx="130" cy="150" r="64" fill="none" stroke="#9ebd70" strokeDasharray="4 6" />
      <circle cx="130" cy="150" r="40" fill="#e5b844" />

      {/* clouds */}
      <g className="cloud">
        <ellipse cx="420" cy="150" rx="46" ry="16" fill="#fffaf0" />
        <ellipse cx="452" cy="138" rx="30" ry="14" fill="#fffaf0" />
        <ellipse cx="392" cy="142" rx="26" ry="12" fill="#fffaf0" />
      </g>
      <g className="cloud" style={{ animationDelay: '-6s' }}>
        <ellipse cx="640" cy="210" rx="40" ry="14" fill="#fffaf0" />
        <ellipse cx="668" cy="200" rx="26" ry="12" fill="#fffaf0" />
      </g>

      {/* farm hills */}
      <path d="M0 340 Q160 250 340 330 T620 340 V420 H0Z" fill="#a7ce67" />
      <path d="M0 372 Q200 310 420 372 T760 376 V420 H0Z" fill="#78be21" />

      {/* barn */}
      <rect x="56" y="318" width="116" height="82" fill="#d85c3c" stroke="#163c2d" strokeWidth="4" />
      <path d="M44 322 L114 266 L184 322Z" fill="#b84a2e" stroke="#163c2d" strokeWidth="4" strokeLinejoin="round" />
      <rect x="92" y="350" width="44" height="50" fill="#f4eedc" stroke="#163c2d" strokeWidth="3" />
      <path d="M92 350 L136 400 M136 350 L92 400" stroke="#163c2d" strokeWidth="3" />

      {/* crop sprouts */}
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(${210 + i * 58} 394)`}>
          <path d="M0 0 V-16" stroke="#1d4936" strokeWidth="3" />
          <path d="M0 -8 Q-12 -8 -12 -20 Q0 -20 0 -8Z" fill="#488e45" />
          <path d="M0 -12 Q12 -12 12 -24 Q0 -24 0 -12Z" fill="#1d4936" />
        </g>
      ))}

      {/* city */}
      {buildings.map(([x, w, h], i) => <Building key={i} x={x} w={w} h={h} i={i} />)}

      {/* ground + road */}
      <rect y="470" width="1200" height="50" fill="#d9ddc6" />
      <rect y="400" width="1200" height="70" fill="#163c2d" />
      <line x1="0" x2="1200" y1="435" y2="435" stroke="#f4eedc" strokeWidth="4" strokeDasharray="28 22" opacity=".7" />
    </svg>
  );
}

function Stop({ s, progress }) {
  const bg = useTransform(progress, [s.at - 0.06, s.at], ['#fffaf0', '#78be21']);
  const Icon = s.icon;
  return (
    <div className="j-stop" style={{ left: `${8 + 80 * s.at}%` }}>
      <motion.span className="j-badge" style={{ background: bg }}>
        <Icon size={20} />
      </motion.span>
      <small>{s.label}</small>
    </div>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 40%'] });
  const left = useTransform(scrollYProgress, [0, 1], ['8%', '88%']);
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="journey" id="journey" ref={ref}>
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-ico"><Truck /></span>
          <h2>Soil to <em className="script">doorstep.</em></h2>
        </div>
      </div>

      <div className="j-stage">
        <Scene />
        <div className="j-track"><motion.i style={{ width: fill }} /></div>
        {STOPS.map((s) => <Stop key={s.label} s={s} progress={scrollYProgress} />)}
        <motion.div className="j-truck" style={{ left, x: '-50%' }}>
          <TruckArt />
        </motion.div>
      </div>
    </section>
  );
}