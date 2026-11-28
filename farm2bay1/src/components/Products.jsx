import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Plus, Minus, Scale } from 'lucide-react';
import { Produce } from './Art.jsx';
import '../styles/Products.css';

export default function Products({ products, cart, add, remove }) {
  return (
    <section className="picks wrap" id="picks">
      <div className="sec-head">
        <span className="sec-ico"><Leaf /></span>
        <h2>Fresh in the <em className="script">basket.</em></h2>
      </div>

      <div className="pick-grid">
        {products.map((p, i) => {
          const n = cart[p.name] || 0;
          return (
            <motion.article
              className="pick"
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="pick-crate" style={{ background: p.bg }}>
                <span className="pick-sign">{p.name}</span>
                <motion.div className="pick-art" whileHover={{ scale: 1.12, rotate: -6 }}>
                  <Produce name={p.art} />
                </motion.div>
              </div>

              <div className="pick-slats">
                <span className="pick-price">₹{p.price}</span>
              </div>

              <div className="pick-foot">
                <span className="pick-unit"><Scale size={14} /> {p.unit}</span>
                {n === 0 ? (
                  <button className="pick-add" onClick={() => add(p.name)} aria-label={`Add ${p.name}`}>
                    <Plus size={20} />
                  </button>
                ) : (
                  <div className="pick-qty">
                    <button onClick={() => remove(p.name)} aria-label="Remove one"><Minus size={14} /></button>
                    <b>{n}</b>
                    <button onClick={() => add(p.name)} aria-label="Add one"><Plus size={14} /></button>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}