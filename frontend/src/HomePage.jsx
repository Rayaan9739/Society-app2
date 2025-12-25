import React from 'react'
import './App.css'

export function HomePage({ onLogout }) {
  return (
    <div className="home-root">
      {/* HEADER */}
      <header className="home-header">
        <div className="home-header-inner">
          <div className="home-logo">TazajMart</div>
          <nav className="home-nav">
            <a href="#" className="home-nav-link">
              Products
            </a>
            <a href="#" className="home-nav-link">
              Deals & Offers
            </a>
            <a href="#" className="home-nav-link">
              Categories
            </a>
            <a href="#" className="home-nav-link">
              Support
            </a>
          </nav>
          <div className="home-header-actions">
            <button className="home-cart-btn" type="button">
              🛒
            </button>
            {onLogout && (
              <button
                type="button"
                className="home-logout-btn"
                onClick={onLogout}
              >
                Log out
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="home-main">
        {/* HERO */}
        <section className="home-hero">
          <div className="home-hero-left">
            <p className="hero-badge">Get free delivery on your first order</p>
            <h1 className="hero-title">
              We deliver <span>groceries</span>
              <br />
              to your doorstep
            </h1>
            <p className="hero-subtitle">
              Fresh products delivered straight to your door. Save time, shop
              life, and enjoy the convenience of quick, efficient delivery.
            </p>
            <button className="hero-cta" type="button">
              Shop now
            </button>
          </div>
          <div className="home-hero-right">
            <div className="hero-image-placeholder">🧺</div>
            <p className="hero-image-caption">Fresh & Organic Groceries</p>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="home-section">
          <div className="home-section-header">
            <h2>Shop by categories</h2>
            <button className="link-button" type="button">
              All categories →
            </button>
          </div>
          <div className="home-category-row">
            {[
              'Vegetables',
              'Bakery',
              'Fruits',
              'Meat',
              'Fresh Fish',
              'Beverages',
            ].map((label) => (
              <div key={label} className="home-category-card">
                <div className="home-category-chip">Low price</div>
                <div className="home-category-name">{label}</div>
                <div className="home-category-sub">Best quality items</div>
              </div>
            ))}
          </div>
        </section>

        {/* LIMITED PRODUCTS / GRID */}
        <section className="home-section">
          <div className="home-section-header">
            <h2>Limited products</h2>
            <button className="link-button" type="button">
              View all →
            </button>
          </div>
          <div className="home-product-grid">
            {[
              {
                name: 'Kaufmann Orchards Fresh Medium Apples',
                price: '$1.25',
                oldPrice: '$1.80',
                tag: '15% OFF',
              },
              {
                name: 'Banana Cavendish fruit',
                price: '$0.40',
                oldPrice: '$0.55',
                tag: 'Best sale',
              },
              {
                name: 'Organic 100% Italian Hass Avocado',
                price: '$12.35',
                oldPrice: '$13.40',
                tag: 'Organic',
              },
              {
                name: 'Arabian Best Beef Meat Kirkland',
                price: '$24.00',
                oldPrice: '$26.50',
                tag: 'Best pick',
              },
            ].map((product) => (
              <article key={product.name} className="home-product-card">
                <div className="home-product-tag">{product.tag}</div>
                <div className="home-product-image">🥬</div>
                <h3 className="home-product-name">{product.name}</h3>
                <div className="home-product-price-row">
                  <span className="home-product-price">{product.price}</span>
                  <span className="home-product-old-price">{product.oldPrice}</span>
                </div>
                <button className="home-product-cta" type="button">
                  Add to cart
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS + INFO STRIP (simplified) */}
        <section className="home-section home-section--two-col">
          <div className="home-panel">
            <h2>What our customers say</h2>
            <p>
              “TazajMart makes my weekly grocery shopping easy and fast. Always
              fresh, always on time.”
            </p>
            <p className="home-panel-author">— Ahmed, regular customer</p>
          </div>
          <div className="home-panel">
            <h2>Why shop with us?</h2>
            <ul className="home-bullet-list">
              <li>Same‑day delivery across the city</li>
              <li>Wide selection of local and imported goods</li>
              <li>Secure online payments</li>
              <li>24/7 customer support</li>
            </ul>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="home-footer-inner">
          <div className="home-footer-brand">TazajMart</div>
          <div className="home-footer-links">
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Help</a>
            <a href="#">Contact</a>
          </div>
          <div className="home-footer-copy">© {new Date().getFullYear()} TazajMart. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
