import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Minus, Plus, Truck, X, ShoppingBasket } from 'lucide-react';
import { Produce } from './Art.jsx';
import '../styles/CartDrawer.css';

export default function CartDrawer({ open, onClose, products, cart, add, remove, total }) {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="cart-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside
            className="cart-panel"
            initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-head">
              <h2><ShoppingBasket size={24} /> <span className="cart-count">{count}</span></h2>
              <button onClick={onClose} aria-label="Close basket"><X /></button>
            </div>

            {count === 0 ? (
              <div className="empty-cart">
                <span className="empty-ico"><ShoppingBasket size={42} /></span>
                <button className="btn-primary" onClick={onClose}>
                  Explore <ArrowRight size={18} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {products.filter((p) => cart[p.name]).map((p) => (
                    <div className="cart-item" key={p.name}>
                      <span className="cart-art" style={{ background: p.bg }}><Produce name={p.art} /></span>
                      <div className="cart-item-details">
                        <b>{p.name}</b>
                        <small>₹{p.price} · {p.unit}</small>
                        <div className="cart-qty">
                          <button onClick={() => remove(p.name)}><Minus size={13} /></button>
                          {cart[p.name]}
                          <button onClick={() => add(p.name)}><Plus size={13} /></button>
                        </div>
                      </div>
                      <strong>₹{p.price * cart[p.name]}</strong>
                    </div>
                  ))}
                </div>

                <div className="cart-total"><Truck size={18} /> <b>₹{total}</b></div>
                <button className="checkout-btn" onClick={() => alert('Demo checkout — connect your checkout flow here!')}>
                  Checkout <ArrowRight size={17} />
                </button>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}