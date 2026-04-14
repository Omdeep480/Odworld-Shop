import { useEffect, useState } from 'react';
import { createProduct, deleteProduct, getProducts, updateProduct } from '../api/productApi';
import { getAllOrders } from '../api/orderApi';

const blank = { name:'', description:'', category:'', price:'', stock:'', imageUrl:'', tags:'', featured:false };

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders]     = useState([]);
  const [formData, setFormData] = useState(blank);
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    const [pd, od] = await Promise.all([getProducts(), getAllOrders()]);
    setProducts(pd); setOrders(od);
  };

  useEffect(() => { load(); }, []);

  const set = (key) => (e) => setFormData((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean)
    };
    if (editingId) { await updateProduct(editingId, payload); }
    else           { await createProduct(payload); }
    setFormData(blank); setEditingId(null); load();
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setFormData({ ...p, price: p.price, stock: p.stock, tags: (p.tags||[]).join(', ') });
  };

  const handleDelete = async (id) => { await deleteProduct(id); load(); };

  return (
    <div className="admin-grid">
      {/* ── Product Form ── */}
      <section className="panel">
        <div className="section-heading">
          <span>Inventory</span>
          <h2>{editingId ? 'Edit product' : 'Add new product'}</h2>
          <p>Manage your catalog with REST-backed CRUD operations.</p>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label>Product name</label>
            <input placeholder="e.g. Wireless Headphones" value={formData.name} onChange={set('name')} required />
          </div>
          <div className="field">
            <label>Category</label>
            <input placeholder="e.g. Electronics" value={formData.category} onChange={set('category')} required />
          </div>
          <div className="field">
            <label>Price (USD)</label>
            <input type="number" step="0.01" placeholder="0.00" value={formData.price} onChange={set('price')} required />
          </div>
          <div className="field">
            <label>Stock quantity</label>
            <input type="number" placeholder="0" value={formData.stock} onChange={set('stock')} required />
          </div>
          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <label>Image URL</label>
            <input placeholder="https://example.com/image.jpg" value={formData.imageUrl} onChange={set('imageUrl')} required />
          </div>
          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <label>Tags (comma separated)</label>
            <input placeholder="tag1, tag2, tag3" value={formData.tags} onChange={set('tags')} />
          </div>
          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <label>Description</label>
            <textarea placeholder="Describe this product…" value={formData.description}
              onChange={set('description')} style={{ minHeight:'110px', resize:'vertical' }} required />
          </div>
          <label className="checkbox-row">
            <input type="checkbox" checked={formData.featured}
              onChange={(e) => setFormData((f) => ({ ...f, featured: e.target.checked }))} />
            Feature on home page
          </label>
          <div style={{ gridColumn: '1 / -1', display:'flex', gap:'0.75rem', marginTop:'0.5rem' }}>
            <button type="submit" className="primary-button" style={{ flex:1 }}>
              {editingId ? 'Update product' : 'Create product'}
            </button>
            {editingId && (
              <button type="button" className="ghost-button"
                onClick={() => { setFormData(blank); setEditingId(null); }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* ── Product List ── */}
      <section className="panel">
        <div className="section-heading">
          <span>Product list</span>
          <h2>Current catalog</h2>
          <p>Edit or remove products directly from the dashboard.</p>
        </div>
        <div className="admin-list">
          {products.map((p) => (
            <div key={p.id} className="admin-list-row">
              <div>
                <div className="item-name">{p.name}</div>
                <div className="item-meta">{p.category} · ${Number(p.price).toFixed(2)}</div>
              </div>
              <div className="inline-actions">
                <button type="button" className="ghost-button" onClick={() => handleEdit(p)}
                  style={{ padding:'0.4rem 0.85rem', fontSize:'0.8rem' }}>Edit</button>
                <button type="button" className="ghost-button btn-danger" onClick={() => handleDelete(p.id)}
                  style={{ padding:'0.4rem 0.85rem', fontSize:'0.8rem' }}>Delete</button>
              </div>
            </div>
          ))}
          {!products.length && <p className="helper-text">No products yet. Add one above.</p>}
        </div>
      </section>

      {/* ── Orders ── */}
      <section className="panel admin-orders">
        <div className="section-heading">
          <span>Orders</span>
          <h2>Recent orders</h2>
          <p>All incoming orders placed by customers.</p>
        </div>
        <div className="admin-list">
          {orders.map((o) => (
            <div key={o.id} className="admin-list-row">
              <div>
                <div className="item-name">{o.customerName}</div>
                <div className="item-meta">{o.customerEmail} · {o.city}, {o.country}</div>
              </div>
              <strong style={{ color:'var(--gold-2)', fontFamily:"'Cormorant Garamond', serif", fontSize:'1.2rem' }}>
                ${Number(o.totalAmount).toFixed(2)}
              </strong>
            </div>
          ))}
          {!orders.length && <p className="helper-text">No orders yet.</p>}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
