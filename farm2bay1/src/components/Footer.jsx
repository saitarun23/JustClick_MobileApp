import React from 'react';
import { motion } from 'motion/react';
import { Sprout, Store, Leaf, Truck } from 'lucide-react';
import { Produce, TruckArt } from './Art.jsx';
import '../styles/Footer.css';

const ROW = ['tomato', 'carrot', 'spinach', 'orange', 'banana', 'egg', 'jar'];
const LINKS = [
  { icon: Store, label: 'Market', href: '#market' },
  { icon: Leaf, label: 'Picks', href: '#picks' },
  { icon: Truck, label: 'Delivery', href: '#journey' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="f-row" aria-hidden="true">
        {ROW.map((n, i) => (
          <motion.span key={i} className="f-item" whileHover={{ y: -8, rotate: -8 }}>
            <Produce name={n} />
          </motion.span>
        ))}
        <TruckArt parked className="f-truck" />
      </div>
      <div className="f-line" />

      <div className="f-bottom">
        <div className="f-brand">
          <span className="f-mark"><Sprout size={20} /></span>
          <span>farm<span className="f-two">2</span>bay</span>
        </div>
        <nav className="f-links">
          {LINKS.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} aria-label={label}>
              <Icon size={18} /> <span>{label}</span>
            </a>
          ))}
        </nav>
        <small>© 2026 Urmistek</small>
      </div>
    </footer>
  );
}