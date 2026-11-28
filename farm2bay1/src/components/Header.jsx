import React from 'react';
import { motion } from 'motion/react';
import { Sprout, ShoppingBasket, Store, Leaf, Truck } from 'lucide-react';
import { Awning } from './Art.jsx';
import '../styles/Header.css';

const NAV = [
  { icon: Store, label: 'Market', href: '#market' },
  { icon: Leaf, label: 'Picks', href: '#picks' },
  { icon: Truck, label: 'Delivery', href: '#journey' },
];

export default function Header({ cartCount, onCart }) {
  return (
    <header className="site-header">
      <Awning className="header-awning" n={40} a="#1d4936" b="#78be21" aria-hidden="true" />
      <div className="header-bar">
        <a className="brand" href="#home">
          <span className="brand-mark"><Sprout size={22} /></span>
          <span>
            farm<span className="brand-two">2</span>bay
            <small>FROM SOIL TO SOUL</small>
          </span>
        </a>

        <nav className="nav">
          {NAV.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} aria-label={label}>
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <button className="cart-btn" onClick={onCart} aria-label="Open basket">
          <ShoppingBasket size={21} />
          {cartCount > 0 && (
            <motion.b key={cartCount} initial={{ scale: 0.3 }} animate={{ scale: 1 }}>
              {cartCount}
            </motion.b>
          )}
        </button>
      </div>
    </header>
  );
}