import Link from 'next/link';

export default function MealCard({ meal }) {
  return (
    <Link href={`/meal/${meal.idMeal}`} className="card">
      <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
      <div className="card-body">
        <h3>{meal.strMeal}</h3>
      </div>
    </Link>
  );
}
