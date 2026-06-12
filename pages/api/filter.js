import { getCached, setCached } from '../../lib/cache';
import { fetchFromMealDB } from '../../lib/mealdb';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { category } = req.query;

  if (!category || !category.trim()) {
    return res.status(400).json({ error: 'Query parameter "category" is required' });
  }

  const cacheKey = `filter:${category.toLowerCase()}`;
  const cached = getCached(cacheKey);
  if (cached) {
    return res.status(200).json(cached);
  }

  try {
    const data = await fetchFromMealDB(`/filter.php?c=${encodeURIComponent(category)}`);
    const result = { meals: data.meals || [] };
    setCached(cacheKey, result);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(502).json({ error: 'Failed to fetch from TheMealDB', details: err.message });
  }
}
