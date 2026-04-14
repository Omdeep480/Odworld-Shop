import { useEffect, useMemo, useState } from 'react';
import { getProducts } from '../api/productApi';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchProducts = async (filters = {}) => {
    setLoading(true);
    try {
      const data = await getProducts(filters);
      setProducts(data);
      if (!filters.search && !filters.category) setAllProducts(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const categories = useMemo(
    () => [...new Set(allProducts.map((p) => p.category))],
    [allProducts]
  );

  const handleFilter = (e) => {
    e.preventDefault();
    fetchProducts({ search: search || undefined, category: category || undefined });
  };

  return (
    <div>
      <SectionHeading
        eyebrow="Catalog"
        title="Browse our collection"
        description="Search by keyword or filter by category using live backend APIs."
      />

      <form className="filter-bar" onSubmit={handleFilter}>
        <input
          type="search"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <button type="submit" className="primary-button">Search</button>
      </form>

      {loading ? (
        <div className="empty-state">
          <div className="empty-icon">⟳</div>
          <h2>Loading products</h2>
          <p>Fetching the catalog from the server…</p>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h2>No results found</h2>
          <p>Try adjusting your search or category filter.</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

export default ProductListPage;
