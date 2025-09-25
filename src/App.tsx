import { useState } from "react";
import "./App.css";
import { useSearchRecipesQuery } from "./features/recipes/recipesApi";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./app/store";
import {
  addFavorite,
  removeFavorite,
  clearFavorites,
} from "./features/favorites/favoritesSlice";
import { Link } from "react-router-dom";

function App() {
  const [query, setQuery] = useState("pasta");
  const [input, setInput] = useState("pasta");
  const { isFetching, isError, error, data } = useSearchRecipesQuery(query);
  const favorites = useSelector((s: RootState) => s.favorites.items);
  const dispatch = useDispatch<AppDispatch>();

  const isFavorite = (id: number) => favorites.some((f) => f.id === id);

  function handleSearch(e?: React.FormEvent) {
    e?.preventDefault();
    setQuery(input);
  }

  return (
    <>
      <form onSubmit={handleSearch}>
        <input value={input} onChange={(e) => setInput(e.target.value)} />
        <button type="submit">Search</button>
      </form>

      {isFetching && <div>Loading…</div>}
      {isError && <div>Error: {(error as any)?.toString?.()}</div>}

      <h2>Results</h2>
      <ul>
        {data?.recipes?.map((r) => (
          <li
            key={r.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <div>
              <Link to={`/recipes/${r.id}`}>
                <strong>{r.name}</strong>
              </Link>
              {r.cuisine ? ` — ${r.cuisine}` : ""}{" "}
              {r.difficulty ? ` — ${r.difficulty}` : ""}
              {r.mealType?.length ? ` — ${r.mealType.join(", ")}` : ""}
            </div>
            <div
              style={{ display: "flex", marginLeft: 5, alignItems: "center" }}
            >
              {/* Link to JSON details (full URL in href) */}
              <a href={`https://dummyjson.com/recipes/${r.id}`} target="_blank">
                View JSON
              </a>

              <button
                onClick={() =>
                  isFavorite(r.id)
                    ? dispatch(removeFavorite(r.id))
                    : dispatch(addFavorite({ id: r.id, title: r.name }))
                }
              >
                {isFavorite(r.id) ? "Remove favorite" : "Add favorite"}
              </button>
            </div>
          </li>
        ))}
      </ul>

      <h2>Favorites ({favorites.length})</h2>
      <button
        onClick={() => dispatch(clearFavorites())}
        disabled={favorites.length === 0}
      >
        Clear all
      </button>
      <ul>
        {favorites.map((f) => (
          <li key={f.id}>
            {f.title}{" "}
            <button onClick={() => dispatch(removeFavorite(f.id))}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
