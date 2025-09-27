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
import { filterByCuisine, sortByName } from "./features/favorites/selectors";
import useDebounce from "./hooks/useDebounce";

function App() {
  const [query, setQuery] = useState("pasta");
  const [input, setInput] = useState("pasta");
  const debouncedInput = useDebounce(input, 200); // Gör inte så mycket eftersom jag har en sökknapp/entertryck, men men..

  const [cuisine, setCuisine] = useState<string>("");
  const [sortAZ, setSortAZ] = useState<boolean>(false);

  const { isFetching, isError, error, data, refetch } =
    useSearchRecipesQuery(query);
  const favorites = useSelector((s: RootState) => s.favorites.items);
  const dispatch = useDispatch<AppDispatch>();

  const isFavorite = (id: number) => favorites.some((f) => f.id === id);

  function handleSearch(e?: React.FormEvent) {
    e?.preventDefault();
    setQuery(debouncedInput);
  }

  const list = data?.recipes ?? [];
  const cuisineOptions = [
    ...new Set(list.map((r) => r.cuisine).filter(Boolean)),
  ];

  let displayed = list;
  if (cuisine) displayed = filterByCuisine(displayed, cuisine);
  if (sortAZ) displayed = sortByName(displayed);

  return (
    <>
      <form
        onSubmit={handleSearch}
        style={{ display: "flex", gap: 8, alignItems: "center" }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search…"
        />
        <button type="submit">Search</button>

        <select value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
          <option value="">All cuisines</option>
          {cuisineOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <label style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
          <input
            type="checkbox"
            checked={sortAZ}
            onChange={(e) => setSortAZ(e.target.checked)}
          />
          Sort A–Z
        </label>
      </form>

      {isFetching && <div>Loading…</div>}
      {isError && (
        <div>
          <p>Error: {JSON.stringify(error)}</p>
          <button onClick={() => refetch()}>Försök igen</button>
        </div>
      )}

      <h2>Results</h2>
      <ul>
        {displayed.map((r) => (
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

            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <a
                href={`https://dummyjson.com/recipes/${r.id}`}
                target="_blank"
                rel="noreferrer"
              >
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
