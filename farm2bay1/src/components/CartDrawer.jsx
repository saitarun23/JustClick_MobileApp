import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Minus, Plus, ShoppingBasket, X } from "lucide-react";
import { Doodle } from "./Doodle.jsx";
import { findImage } from "../images.js";
import "../styles/CartDrawer.css";

export default function CartDrawer({
  open,
  onClose,
  products,
  cart,
  add,
  remove,
  total,
}) {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const items = products.filter((p) => cart[p.name]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cart-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="cart-panel"
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-head">
              <h2 className="script">
                Your basket <span>{count}</span>
              </h2>
              <button
                className="cart-close"
                onClick={onClose}
                aria-label="Close basket"
              >
                <X size={20} />
              </button>
            </div>

            {count === 0 ? (
              <div className="empty-cart">
                <div className="empty-badge">
                  <ShoppingBasket size={44} strokeWidth={1.6} />
                </div>
                <h3 className="script">Nothing here yet</h3>
                <p>Add something fresh from today’s menu.</p>
                <button className="cart-back" onClick={onClose}>
                  Back to the menu
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {items.map((p) => {
                    const url = findImage(p.key);
                    const n = cart[p.name];
                    return (
                      <div
                        className="cart-item"
                        key={p.name}
                        style={{
                          "--tint": p.tint || "#e6efd0",
                          "--color": p.color || "#4a8c45",
                        }}
                      >
                        <div className="cart-thumb">
                          {url ? (
                            <img src={url} alt={p.name} draggable={false} />
                          ) : (
                            <Doodle
                              name={p.art}
                              sw={2.4}
                              stroke="#1d4936"
                            />
                          )}
                        </div>

                        <div className="cart-info">
                          <b className="script">{p.name}</b>
                          <small>
                            ₹{p.price} · {p.unit}
                          </small>

                          <div className="cart-qty">
                            <button
                              onClick={() => remove(p.name)}
                              aria-label={`Remove one ${p.name}`}
                            >
                              <Minus size={14} />
                            </button>
                            <span>{n}</span>
                            <button
                              onClick={() => add(p.name)}
                              aria-label={`Add one ${p.name}`}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>

                        <strong className="cart-line">₹{p.price * n}</strong>
                      </div>
                    );
                  })}
                </div>

                <div className="cart-summary">
                  <div className="cart-row">
                    <span>
                      {count} {count === 1 ? "item" : "items"}
                    </span>
                    <span>₹{total}</span>
                  </div>
                  <div className="cart-total">
                    <span>Subtotal</span>
                    <b>₹{total}</b>
                  </div>
                  <button
                    className="checkout-btn"
                    onClick={() =>
                      alert("Demo checkout — connect your checkout flow here!")
                    }
                  >
                    Checkout <ArrowRight size={18} />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}