import React from "react";
import { motion } from "motion/react";
import { Doodle } from "./Doodle.jsx";
import { findImage } from "../images.js";
import { CATEGORIES } from "../products/data.js";
import "../styles/Market.css";

export default function Market() {
  return (
    <section className="market" id="market">
      <div className="wrap">
        <div className="market-head">
          <h2 className="sec-title">Pick your goodness</h2>
          <p className="sec-sub">Little things from the farm</p>
        </div>

        <div className="sq-grid">
          {CATEGORIES.map((c, i) => {
            const url = findImage(...c.keys);
            return (
              <motion.a
                key={c.name}
                href="#menu"
                className="sq"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <h3 className="script">{c.name}</h3>
                {url ? (
                  <img
                    className="sq-img"
                    src={url}
                    alt={c.name}
                    draggable={false}
                  />
                ) : (
                  <Doodle
                    className="sq-doodle"
                    name={c.art}
                    sw={2}
                    stroke="#1d4936"
                  />
                )}
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}