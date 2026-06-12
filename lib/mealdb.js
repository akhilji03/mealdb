const BASE_URL = `https://www.themealdb.com/api/json/v1/${process.env.MEALDB_API_KEY || '1'}`;

export async function fetchFromMealDB(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`MealDB API error: ${res.status}`);
  }
  return res.json();
}
