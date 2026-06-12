import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import MealCard from '../components/MealCard';

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error | empty
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSearch(e) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      if (!data.meals || data.meals.length === 0) {
        setMeals([]);
        setStatus('empty');
      } else {
        setMeals(data.meals);
        setStatus('success');
      }
    } catch (err) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  }

  return (
    <Layout>
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a meal (e.g. Arrabiata, Pasta, Chicken)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn" type="submit">
          Search
        </button>
      </form>

      {status === 'loading' && <p className="state-msg">Searching for meals...</p>}

      {status === 'error' && (
        <p className="state-msg" style={{ color: '#e63946' }}>
          {errorMsg}
        </p>
      )}

      {status === 'empty' && (
        <p className="state-msg">No meals found for &quot;{query}&quot;. Try another search.</p>
      )}

      {status === 'idle' && (
        <p className="state-msg">
          Search for a recipe by name, browse by{' '}
          <a href="/categories">category</a>, or try a{' '}
          <a href="/random">random meal</a>.
        </p>
      )}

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
