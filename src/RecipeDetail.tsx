import { useParams, Link } from "react-router-dom";
import { useGetRecipeByIdQuery } from "./features/recipes/recipesApi";

export default function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useGetRecipeByIdQuery(Number(id));

  if (isLoading) return <p>Loading…</p>;
  if (error) return <p>Error loading recipe</p>;
  if (!data) return <p>No recipe found</p>;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>
        <strong>Cuisine:</strong> {data.cuisine}
      </p>
      <p>
        <strong>Difficulty:</strong> {data.difficulty}
      </p>
      <p>
        <strong>Servings:</strong> {data.servings}
      </p>
      <p>
        <strong>Calories:</strong> {data.caloriesPerServing}
      </p>

      <h2>Ingredients</h2>
      <ul>
        {data?.ingredients?.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>

      <h2>Instructions</h2>
      <ol>
        {data?.instructions?.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <p>
        <Link to="/">⬅ Back to search</Link>
      </p>
    </div>
  );
}
