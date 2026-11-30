import React from 'react';
import { motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { Doodle } from './Doodle.jsx';
import { findImage } from '../images.js';
import '../styles/Menu.css';

function Badge({ p }) {
  const url = findImage(p.key);
  return (
    <motion.div
      className={`badge${url ? ' has-img' : ''}`}
      style={{ background: url ? p.tint : p.color }}
      whileHover={{ rotate: -6, scale: 1.07 }}
    >
      {url ? <img src={url} alt={p.name} draggable={false} /> : <Doodle name={p.art} sw={2.4} />}
    </motion.div>
  );
}

function Row({ p, i, cart, add, remove }) {
  const n = cart[p.name] || 0;
  return (
    <motion.div
      className={`menu-row${i % 2 ? ' flip' : ''}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
    >
      <div className="menu-text">
        <h3 className="script">{p.name}</h3>
        <p>{p.note}</p>
        {n === 0 ? (
          <button className="add" onClick={() => add(p.name)}>
            <Plus size={14} /> Add
          </button>
        ) : (
          <div className="qty">
            <button onClick={() => remove(p.name)} aria-label="Remove one"><Minus size={14} /></button>
            <b>{n}</b>
            <button onClick={() => add(p.name)} aria-label="Add one"><Plus size={14} /></button>
          </div>
        )}
      </div>

      <div className="menu-side">
        <Badge p={p} />
        <div className="price">
          <span><small className="script">each</small> <b>₹{p.price}</b></span>
          <em>{p.unit}</em>
        </div>
      </div>
    </motion.div>
  );
}

export default function Menu({ products, cart, add, remove }) {
  const half = Math.ceil(products.length / 2);
  const cols = [products.slice(0, half), products.slice(half)];

  return (
    <section className="menu" id="menu">
      <div className="wrap">
        <div className="menu-head">
          <h2 className="sec-title">Today’s menu</h2>
          <p className="sec-sub">Picked fresh, priced simply</p>
        </div>

        <div className="menu-cards">
          {cols.map((list, c) => (
            <div className="menu-card" key={c}>
              {list.map((p, i) => (
                <Row key={p.name} p={p} i={i + c} cart={cart} add={add} remove={remove} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}