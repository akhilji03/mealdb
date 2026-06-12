import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Layout from '../../components/Layout';
import { getIngredients, getYoutubeEmbedUrl } from '../../lib/mealHelpers';

export default function MealDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [meal, setMeal] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!id) return;

    async function load() {
      setStatus('loading');
      try {
        const res = await fetch(`/api/meal/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load meal');
        setMeal(data.meal);
        setStatus('success');
      } catch (err) {
        setStatus('error');
      }
    }

    load();
  }, [id]);

  if (status === 'loading') {
    return (
      <Layout>
        <p className="state-msg">Loading recipe...</p>
      </Layout>
    );
  }

  if (status === 'error' || !meal) {
    return (
      <Layout>
        <p className="state-msg">Could not load this recipe. Please try again later.</p>
      </Layout>
    );
  }

  const ingredients = getIngredients(meal);
  const videoUrl = getYoutubeEmbedUrl(meal.strYoutube);

  return (
    <Layout title={`${meal.strMeal} - TheMealDB Explorer`}>
      <Link href="/" className="back-link">
        ← Back to search
      </Link>

      <div className="meal-detail">
        <div className="meal-detail-header">
          <img src={meal.strMealThumb} alt={meal.strMeal} />
          <div className="meal-detail-meta">
            <h2>{meal.strMeal}</h2>
            {meal.strCategory && <span className="tag">{meal.strCategory}</span>}
            {meal.strArea && <span className="tag">{meal.strArea}</span>}

            <h3>Ingredients</h3>
            <ul className="ingredients-list">
              {ingredients.map((ing, idx) => (
                <li key={idx}>
                  {ing.measure} {ing.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3>Instructions</h3>
        <p className="instructions">{meal.strInstructions}</p>

        {videoUrl && (
          <>
            <h3>Video</h3>
            <div className="video-wrapper">
              <iframe
                src={videoUrl}
                title={`${meal.strMeal} video`}
                allowFullScreen
              />
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
