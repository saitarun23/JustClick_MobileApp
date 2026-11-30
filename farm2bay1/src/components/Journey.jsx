import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { Doodle, TruckArt } from './Doodle.jsx';
import '../styles/Journey.css';

const ROAD = 'M40 300 C200 210, 300 210, 400 300 S600 390, 800 300 S1000 210, 1160 300';
const CARD = 124;
const STEM = 48;

const STOPS = [
  { word: 'Farm', art: 'sprout', color: '#488e45', at: 0.1 },
  { word: 'Pack', art: 'crate', color: '#d85c3c', at: 0.38 },
  { word: 'Bay', art: 'city', color: '#1d4936', at: 0.64 },
  { word: 'Door', art: 'house', color: '#6f9e35', at: 0.92 },
];

function Stop({ s, pt, p, below }) {
  const scale = useTransform(p, [s.at - 0.08, s.at], [0.6, 1]);
  const opacity = useTransform(p, [s.at - 0.08, s.at], [0.3, 1]);
  const y = below ? pt.y + STEM + CARD : pt.y - STEM;
  const stemEnd = below ? pt.y + STEM : pt.y - STEM;

  return (
    <g>
      <line x1={pt.x} y1={pt.y} x2={pt.x} y2={stemEnd} stroke="#a7ce67" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
      <g transform={`translate(${pt.x} ${y})`}>
        <motion.g className="stop-g" style={{ scale, opacity }}>
          <rect x={-CARD / 2} y={-CARD} width={CARD} height={CARD} fill="#fffaf0" stroke="#163c2d" strokeWidth="3" />
          <path d="M-54 0 A54 54 0 0 1 54 0Z" fill={s.color} />
          <Doodle name={s.art} sw={2.2} stroke="#fff" x="-23" y="-50" width="46" height="46" />
          <text x="-52" y="-92" fontFamily="'Caveat Brush', cursive" fontSize="32" fill="#1d4936">
            {s.word}
          </text>
        </motion.g>
      </g>
    </g>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const pathRef = useRef(null);
  const truckRef = useRef(null);
  const panRef = useRef(null);
  const wRef = useRef(1200);
  const [W, setW] = useState(1200);
  const [pts, setPts] = useState([]);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  /* move the truck along the road, and pan the scene on narrow screens */
  const place = (v) => {
    const path = pathRef.current;
    const truck = truckRef.current;
    if (!path || !truck) return;
    const L = path.getTotalLength();
    const d = L * Math.min(Math.max(v, 0), 1);
    const a = path.getPointAtLength(d);
    const b = path.getPointAtLength(Math.min(L, d + 2));
    const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    truck.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${ang})`);

    if (panRef.current) {
      const vw = window.innerWidth;
      const k = wRef.current / 1200;
      const pan = Math.min(0, Math.max(vw - wRef.current, vw / 2 - a.x * k));
      panRef.current.style.transform = `translateX(${pan}px)`;
    }
  };
  useMotionValueEvent(p, 'change', place);

  useEffect(() => {
    const size = () => {
      const byHeight = Math.max(560, (window.innerHeight - 200) * 2);
      const w = Math.min(1200, Math.max(Math.min(window.innerWidth, byHeight), 820));
      wRef.current = w;
      setW(w);
      place(p.get());
    };
    size();
    window.addEventListener('resize', size);
    return () => window.removeEventListener('resize', size);
  }, []);

  useLayoutEffect(() => {
    const path = pathRef.current;
    const L = path.getTotalLength();
    setPts(STOPS.map((s) => path.getPointAtLength(L * s.at)));
    place(p.get());
  }, []);

  return (
    <section className="journey" id="journey" ref={ref}>
      <div className="j-pin">
        <div className="j-circles" aria-hidden="true"><i /><i /><i /></div>

        <div className="j-title">
          <h2 className="script">Soil to <span>doorstep</span></h2>
        </div>

        <div className="j-view">
          <div className="j-pan" ref={panRef} style={{ width: W }}>
            <svg viewBox="0 0 1200 600" width={W} height={W / 2} role="img" aria-label="A truck driving from the farm to your door">
              <path ref={pathRef} d={ROAD} fill="none" stroke="#163c2d" strokeWidth="34" strokeLinecap="round" />
              <path d={ROAD} fill="none" stroke="#f4eedc" strokeWidth="3" strokeDasharray="12 14" opacity=".7" />
              {pts.map((pt, i) => (
                <Stop key={STOPS[i].word} s={STOPS[i]} pt={pt} p={p} below={i % 2 === 1} />
              ))}
              <g ref={truckRef}>
                <TruckArt x="-72" y="-62" width="144" height="77" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}