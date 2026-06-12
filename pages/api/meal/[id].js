import { getCached, setCached } from '../../../lib/cache';
import { fetchFromMealDB } from '../../../lib/mealdb';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Meal id is required' });
  }

  const cacheKey = `meal:${id}`;
  const cached = getCached(cacheKey);
  if (cached) {
    return res.status(200).json(cached);
  }

  try {
    const data = await fetchFromMealDB(`/lookup.php?i=${encodeURIComponent(id)}`);
    const meal = (data.meals && data.meals[0]) || null;

    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }

    const result = { meal };
    setCached(cacheKey, result);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(502).json({ error: 'Failed to fetch from TheMealDB', details: err.message });
  }
}
