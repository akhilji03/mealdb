import { useEffect, useState, useCallback } from 'react';
import Layout from '../components/Layout';
import { getIngredients, getYoutubeEmbedUrl } from '../lib/mealHelpers';

export default function RandomMeal() {
  const [meal, setMeal] = useState(null);
  const [status, setStatus] = useState('loading');

  const loadRandom = useCallback(async () => {
    setStatus('loading');
    try {
      const res = await fetch('/api/random');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load meal');
      setMeal(data.meal);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadRandom();
  }, [loadRandom]);

  return (
    <Layout title="Random Meal - TheMealDB Explorer">
      <div style={{ marginBottom: '1rem' }}>
        <button className="btn" onClick={loadRandom}>
          🎲 I&apos;m feeling hungry — give me another!
        </button>
      </div>

      {status === 'loading' && <p className="state-msg">Finding something tasty...</p>}
      {status === 'error' && <p className="state-msg">Could not load a random meal. Please try again.</p>}

      {status === 'success' && meal && (
        <div className="meal-detail">
          <div className="meal-detail-header">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <div className="meal-detail-meta">
              <h2>{meal.strMeal}</h2>
              {meal.strCategory && <span className="tag">{meal.strCategory}</span>}
              {meal.strArea && <span className="tag">{meal.strArea}</span>}

              <h3>Ingredients</h3>
              <ul className="ingredients-list">
                {getIngredients(meal).map((ing, idx) => (
                  <li key={idx}>
                    {ing.measure} {ing.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3>Instructions</h3>
          <p className="instructions">{meal.strInstructions}</p>

          {getYoutubeEmbedUrl(meal.strYoutube) && (
            <>
              <h3>Video</h3>
              <div className="video-wrapper">
                <iframe
                  src={getYoutubeEmbedUrl(meal.strYoutube)}
                  title={`${meal.strMeal} video`}
                  allowFullScreen
                />
              </div>
            </>
          )}
        </div>
      )}
    </Layout>
  );
}
