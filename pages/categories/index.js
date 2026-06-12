import { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load categories');
        setCategories(data.categories);
        setStatus('success');
      } catch (err) {
        setStatus('error');
      }
    }
    load();
  }, []);

  return (
    <Layout title="Categories - TheMealDB Explorer">
      <h2>Browse by Category</h2>

      {status === 'loading' && <p className="state-msg">Loading categories...</p>}
      {status === 'error' && <p className="state-msg">Failed to load categories. Please try again later.</p>}

      {status === 'success' && (
        <div style={{ marginBottom: '1.5rem' }}>
          {categories.map((cat) => (
            <Link
              key={cat.idCategory}
              href={`/categories/${encodeURIComponent(cat.strCategory)}`}
              className="category-pill"
            >
              {cat.strCategory}
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}
