import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Store } from 'lucide-react';
import { Awning, Produce } from './Art.jsx';
import { CATEGORIES } from '../products/data.js';
import '../styles/Market.css';

export default function Market() {
  return (
    <section className="market wrap" id="market">
      <div className="sec-head">
        <span className="sec-ico"><Store /></span>
        <h2>The <em className="script">market</em></h2>
      </div>

      <div className="stall-row">
        {CATEGORIES.map((c, i) => (
          <motion.a
            key={c.name}
            href="#picks"
            className="mini-stall"
            style={{ '--bg': c.bg }}
            whileHover="hover"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <motion.div className="ms-awning" variants={{ hover: { scaleY: 1.14 } }}>
              <Awning n={6} a={c.a} b={c.b} />
            </motion.div>
            <span className="ms-post l" />
            <span className="ms-post r" />
            <motion.div className="ms-produce" variants={{ hover: { y: -10, rotate: -6 } }}>
              <Produce name={c.art} />
            </motion.div>
            <div className="ms-counter">
              <h3>{c.name}</h3>
              <ArrowUpRight size={18} />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}