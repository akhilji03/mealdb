import { fetchFromMealDB } from '../../lib/mealdb';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Random results are intentionally NOT cached
  try {
    const data = await fetchFromMealDB('/random.php');
    const meal = (data.meals && data.meals[0]) || null;

    if (!meal) {
      return res.status(502).json({ error: 'No meal returned from TheMealDB' });
    }

    return res.status(200).json({ meal });
  } catch (err) {
    return res.status(502).json({ error: 'Failed to fetch from TheMealDB', details: err.message });
  }
}
