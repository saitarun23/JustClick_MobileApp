import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Minus, Plus, X } from "lucide-react";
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
              <button onClick={onClose} aria-label="Close basket">
                <X />
              </button>
            </div>

            {count === 0 ? (
              <div className="empty-cart">
                <div className="empty-badge">
                  <Doodle name="crate" sw={2.4} />
                </div>
                <h3 className="script">Nothing here yet</h3>
                <button className="btn" onClick={onClose}>
                  Back to the menu
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {products
                    .filter((p) => cart[p.name])
                    .map((p) => (
                      <div className="cart-item" key={p.name}>
                        <span
                          className="cart-badge"
                          style={{ background: p.color }}
                        >
                          <Doodle name={p.art} sw={2.6} />
                        </span>
                        <div className="cart-item-details">
                          <b className="script">{p.name}</b>
                          {(() => {
                            const url = findImage(p.key);
                            return (
                              <span
                                className={`cart-badge${url ? " has-img" : ""}`}
                                style={{ background: url ? p.tint : p.color }}
                              >
                                {url ? (
                                  <img
                                    src={url}
                                    alt={p.name}
                                    draggable={false}
                                  />
                                ) : (
                                  <Doodle name={p.art} sw={2.6} />
                                )}
                              </span>
                            );
                          })()}
                          <small>
                            ₹{p.price} · {p.unit}
                          </small>
                          <div className="cart-qty">
                            <button onClick={() => remove(p.name)}>
                              <Minus size={13} />
                            </button>
                            {cart[p.name]}
                            <button onClick={() => add(p.name)}>
                              <Plus size={13} />
                            </button>
                          </div>
                        </div>
                        <strong>₹{p.price * cart[p.name]}</strong>
                      </div>
                    ))}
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
