import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productApi';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';

function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    getProducts().then((products) => {
      setFeaturedProducts(products.filter((p) => p.featured).slice(0, 3));
    });
  }, []);

  return (
    <div className="homepage">
      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-eyebrow">Modern Commerce Experience</div>
          <h1>
            <strong>Premium picks,</strong><br />
            <em>one polished</em><br />
            storefront.
          </h1>
          <p className="hero-desc">
            Browse curated products, manage your cart, place secure orders,
            and administer inventory — all from a single full-stack app.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="primary-button">Shop collection</Link>
            <Link to="/admin" className="ghost-button">Admin dashboard</Link>
          </div>
        </div>

        <div className="hero-stats">
          <div className="hero-main-card">
            <div className="hero-main-card-label">Stack overview</div>
            <h3>React + Spring Boot</h3>
            <p>RESTful, modular, scalable, and ready for MongoDB-backed commerce workflows.</p>
          </div>
          <div className="tech-grid">
            {[
              { name: 'JWT Auth', desc: 'Secured sessions' },
              { name: 'MongoDB', desc: 'Flexible catalog' },
              { name: 'Axios', desc: 'API integration' },
              { name: 'Maven', desc: 'Production build' },
            ].map((t) => (
              <div key={t.name} className="tech-item">
                <div className="tech-item-name">{t.name}</div>
                <div className="tech-item-desc">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured ── */}
      {featuredProducts.length > 0 && (
        <section>
          <SectionHeading
            eyebrow="Featured now"
            title="High-impact products for everyday use"
            description="A launch-ready assortment seeded into MongoDB so the catalog is useful on first run."
          />
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default HomePage;
