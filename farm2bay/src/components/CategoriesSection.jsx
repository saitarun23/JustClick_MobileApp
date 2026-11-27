import React from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { CategorySquareArt, ProductIllustration } from './Illustrations';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/categories.css';

export default function CategoriesSection({
  catalogRef,
  activeCategory,
  onSelectCategory,
  filteredProducts,
  cart,
  onUpdateQty,
  onResetFilters,
}) {
  const [topCatRef, topCatVisible] = useScrollReveal(0.1);
  const [gridRef, gridVisible] = useScrollReveal(0.08);

  const activeCategoryObj =
    CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  const getCategoryCount = (catId) => {
    if (catId === 'all') return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.category === catId).length;
  };

  return (
    <>
      {/* TOP PLAYFUL TILTED WOODEN CRATE CATEGORIES */}
      <section
        ref={topCatRef}
        className={`top-categories-section reveal-block ${topCatVisible ? 'is-visible' : ''}`}
      >
        <div className="store-container">
          <div className="top-cat-heading">
            <div>
              <span className="eyebrow-tag">PICK YOUR HARVEST CRATE</span>
              <h2>Farmer&apos;s Market Aisles</h2>
            </div>
            <p>Tap any crate below to jump straight to fresh farm picks</p>
          </div>

          <div className="top-cat-row">
            {CATEGORIES.map((cat, index) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  style={{ transitionDelay: `${index * 45}ms` }}
                  className={`top-cat-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelectCategory(cat.id, true)}
                >
                  <div
                    className="top-cat-square"
                    style={{ backgroundColor: cat.tint }}
                  >
                    <CategorySquareArt category={cat.id} />
                  </div>
                  <span className="top-cat-label">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* TWO-COLUMN MARKET PEGBOARD SIDEBAR + HANG-TAG PRODUCE SHELF */}
      <section
        ref={catalogRef}
        id="market"
        className="split-catalog-section"
      >
        <div
          ref={gridRef}
          className={`store-container split-catalog-grid reveal-block ${gridVisible ? 'is-visible' : ''}`}
        >
          {/* Left Pegboard Sidebar */}
          <aside className="categories-sidebar-card">
            <div className="sidebar-header-strip">
              <h3 className="sidebar-title">Market Stalls</h3>
            </div>
            <div className="sidebar-cat-list">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`sidebar-cat-btn ${isActive ? 'active' : ''}`}
                    onClick={() => onSelectCategory(cat.id, false)}
                  >
                    <span
                      className="sidebar-square-thumb"
                      style={{ backgroundColor: cat.tint }}
                    >
                      <CategorySquareArt category={cat.id} />
                    </span>
                    <span className="sidebar-cat-name">{cat.label}</span>
                    <span className="sidebar-cat-count">
                      {getCategoryCount(cat.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Hang-Tag Produce Grid */}
          <div className="catalog-main-panel">
            <div className="catalog-panel-header">
              <h2>{activeCategoryObj.label}</h2>
              <span className="product-count-label">
                {filteredProducts.length} Fresh Picks
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="no-products-box">
                <p>No farm items matched your search right now.</p>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={onResetFilters}
                >
                  Show All Harvest Items
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product, idx) => {
                  const qty = cart[product.id] || 0;
                  return (
                    <article
                      key={product.id}
                      style={{ transitionDelay: `${(idx % 6) * 40}ms` }}
                      className="product-card"
                    >
                      <div className="card-art-frame">
                        <ProductIllustration
                          category={product.category}
                          accent={product.accent}
                        />
                      </div>

                      <div className="card-body">
                        <span className="card-cat-tag">{product.categoryLabel}</span>
                        <h3>{product.name}</h3>
                        <p className="card-origin">From {product.origin}</p>
                        <p className="card-unit">{product.unit}</p>

                        <div className="card-footer">
                          <span className="card-price">₹{product.price}</span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              className="add-btn"
                              onClick={() => onUpdateQty(product.id, 1)}
                            >
                              + Toss In
                            </button>
                          ) : (
                            <div className="qty-stepper">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => onUpdateQty(product.id, qty - 1)}
                              >
                                −
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => onUpdateQty(product.id, qty + 1)}
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}