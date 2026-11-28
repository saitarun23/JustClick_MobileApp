import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingBasket } from 'lucide-react';
import { Produce, TruckArt } from './Art.jsx';
import '../styles/Closing.css';

const FLOATERS = [
  { n: 'tomato', x: '6%', y: '14%', s: 84, d: 0 },
  { n: 'orange', x: '84%', y: '12%', s: 88, d: 0.4 },
  { n: 'carrot', x: '14%', y: '62%', s: 96, d: 0.8 },
  { n: 'banana', x: '80%', y: '60%', s: 90, d: 1.2 },
  { n: 'spinach', x: '30%', y: '8%', s: 70, d: 1.6 },
  { n: 'jar', x: '68%', y: '8%', s: 68, d: 1 },
  { n: 'egg', x: '66%', y: '80%', s: 56, d: 0.6 },
  { n: 'tomato', x: '26%', y: '82%', s: 58, d: 0.2 },
];

export default function Closing() {
  const [parked, setParked] = useState(false);
  return (
    <section className="closing">
      <div className="closing-sun" />
      {FLOATERS.map((f, i) => (
        <motion.span
          key={i}
          className="floater"
          style={{ left: f.x, top: f.y, width: f.s }}
          animate={{ y: [0, -14, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: f.d }}
        >
          <Produce name={f.n} />
        </motion.span>
      ))}

      <div className="closing-inner">
        <h2>Fresh to your <em className="script">door.</em></h2>
        <motion.div
          className="closing-truck"
          initial={{ x: '-70vw' }}
          whileInView={{ x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          onAnimationComplete={() => setParked(true)}
        >
          <TruckArt parked={parked} />
        </motion.div>
        <div className="closing-road" />
        <a className="btn-light" href="#picks">
          <ShoppingBasket size={18} /> Shop <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}