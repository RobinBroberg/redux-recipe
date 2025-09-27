import type { Favorite } from "../features/favorites/favoritesSlice";

export function loadFavorites(): Favorite[] {
  const favorites = localStorage.getItem("favorites");
  return favorites ? (JSON.parse(favorites) as Favorite[]) : [];
}

export function saveFavorites(items: Favorite[]) {
  localStorage.setItem("favorites", JSON.stringify(items));
}
