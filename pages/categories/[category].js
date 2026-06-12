import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Layout from '../../components/Layout';
import MealCard from '../../components/MealCard';

export default function CategoryPage() {
  const router = useRouter();
  const { category } = router.query;

  const [meals, setMeals] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!category) return;

    async function load() {
      setStatus('loading');
      try {
        const res = await fetch(`/api/filter?category=${encodeURIComponent(category)}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load meals');

        if (!data.meals || data.meals.length === 0) {
          setStatus('empty');
        } else {
          setMeals(data.meals);
          setStatus('success');
        }
      } catch (err) {
        setStatus('error');
      }
    }

    load();
  }, [category]);

  return (
    <Layout title={`${category || ''} - TheMealDB Explorer`}>
      <Link href="/categories" className="back-link">
        ← All categories
      </Link>
      <h2>{category}</h2>

      {status === 'loading' && <p className="state-msg">Loading meals...</p>}
      {status === 'error' && <p className="state-msg">Failed to load meals. Please try again later.</p>}
      {status === 'empty' && <p className="state-msg">No meals found in this category.</p>}

      {status === 'success' && (
        <div className="grid">
          {meals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </Layout>
  );
}
