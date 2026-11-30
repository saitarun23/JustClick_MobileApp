import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Plus, Minus, Search, X, Check } from "lucide-react";
import { Doodle } from "./Doodle.jsx";
import { findImage } from "../images.js";
import "../styles/Menu.css";

function ProductCard({ p, i, cart, add, remove }) {
  const n = cart[p.name] || 0;
  const url = findImage(p.key);

  return (
    <motion.article
      className={`pr${n > 0 ? " in-cart" : ""}`}
      style={{ "--tint": p.tint || "#e6efd0", "--color": p.color || "#4a8c45" }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (i % 4) * 0.08 }}
    >
      {/* Colored poster panel */}
      <div className="pr-art">
        <div className="pr-bg">
          {/* <span className="pr-ghost script" aria-hidden="true">
            {p.name}
          </span> */}
          {/* <span className="pr-sun" /> */}

          {url ? (
            <img className="pr-img" src={url} alt={p.name} draggable={false} />
          ) : (
            <Doodle className="pr-doodle" name={p.art} sw={2.4} stroke="#1d4936" />
          )}

          <span className="pr-wave" />
        </div>

        {n > 0 && (
          <span className="pr-badge">
            <Check size={12} /> {n} in basket
          </span>
        )}

        <div className="pr-sticker">
          <b>₹{p.price}</b>
          <em>{p.unit}</em>
        </div>
      </div>

      {/* White body */}
      <div className="pr-body">
        <h3 className="script">{p.name}</h3>
        <p>{p.note}</p>

        {n === 0 ? (
          <button className="pr-add" onClick={() => add(p.name)}>
            <Plus size={18} /> Add to basket
          </button>
        ) : (
          <div className="pr-qty">
            <button onClick={() => remove(p.name)} aria-label="Remove one">
              <Minus size={18} />
            </button>
            <span>
              <b>{n}</b> <small>in basket</small>
            </span>
            <button onClick={() => add(p.name)} aria-label="Add one">
              <Plus size={18} />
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
            <b>{list.length}</b> {list.length === 1 ? "item" : "items"} fresh today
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
          <div className="pr-grid">
            {list.map((p, i) => (
              <ProductCard key={p.name} p={p} i={i} cart={cart} add={add} remove={remove} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}