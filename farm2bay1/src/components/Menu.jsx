import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Plus, Minus, Search, Leaf, ShoppingBasket, X } from "lucide-react";
import { Doodle } from "./Doodle.jsx";
import { findImage } from "../images.js";
import "../styles/Menu.css";

function ProductCard({ p, i, cart, add, remove }) {
  const n = cart[p.name] || 0;
  const url = findImage(p.key);

  return (
    <motion.article
      className={`pc${n > 0 ? " in-cart" : ""}`}
      style={{ "--tint": p.tint || "#e6efd0", "--color": p.color || "#4a8c45" }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (i % 4) * 0.08 }}
    >
      {/* Image area */}
      <div className="pc-art">
        <div className="pc-arch" style={!url ? { background: p.color } : undefined} />

        {url ? (
          <img className="pc-img" src={url} alt={p.name} draggable={false} />
        ) : (
          <Doodle className="pc-doodle" name={p.art} sw={2.4} />
        )}

        <span className="pc-fresh">
          <Leaf size={13} /> Fresh
        </span>

        {n > 0 && (
          <span className="pc-count">
            <ShoppingBasket size={13} /> {n} in basket
          </span>
        )}

        <div className="pc-tag">
          <b>₹{p.price}</b>
          <em>{p.unit}</em>
        </div>
      </div>

      {/* Info */}
      <div className="pc-body">
        <h3 className="script">{p.name}</h3>
        <p>{p.note}</p>
      </div>

      {/* Action */}
      <div className="pc-foot">
        {n === 0 ? (
          <button className="pc-add" onClick={() => add(p.name)}>
            <Plus size={16} /> Add to basket
          </button>
        ) : (
          <div className="pc-qty">
            <button onClick={() => remove(p.name)} aria-label="Remove one">
              <Minus size={16} />
            </button>
            <span>
              <b>{n}</b> <small>x ₹{p.price}</small>
            </span>
            <button onClick={() => add(p.name)} aria-label="Add one">
              <Plus size={16} />
            </button>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Menu({ products, cart, add, remove }) {
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        (p.note || "").toLowerCase().includes(s)
    );
  }, [products, q]);

  return (
    <section className="menu" id="menu">
      <div className="wrap">
        <div className="menu-head">
          <h2 className="sec-title">Today’s menu</h2>
          <p className="sec-sub">Picked fresh, priced simply</p>
        </div>

        <div className="menu-bar">
          <p className="menu-count">
            <Leaf size={16} />
            <span>
              <b>{list.length}</b> {list.length === 1 ? "item" : "items"} fresh today
            </span>
          </p>

          <label className="menu-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search tomatoes, spinach..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </label>
        </div>

        {list.length === 0 ? (
          <div className="menu-empty">
            <Search size={28} />
            <p>Nothing found for “{q}”. Try another name.</p>
          </div>
        ) : (
          <div className="pc-grid">
            {list.map((p, i) => (
              <ProductCard key={p.name} p={p} i={i} cart={cart} add={add} remove={remove} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}