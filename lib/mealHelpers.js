// TheMealDB returns ingredients/measures as strIngredient1..20 / strMeasure1..20
export function getIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        name: ingredient.trim(),
        measure: (measure || '').trim(),
      });
    }
  }
  return ingredients;
}

export function getYoutubeEmbedUrl(youtubeUrl) {
  if (!youtubeUrl) return null;
  const match = youtubeUrl.match(/(?:v=|\/)([0-9A-Za-z_-]{11}).*/);
  const videoId = match ? match[1] : null;
  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
}
