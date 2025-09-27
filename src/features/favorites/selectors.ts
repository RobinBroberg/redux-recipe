import type { Recipe } from "../../types/recipe";

export const sortByName = (recipes: Recipe[]) =>
  [...recipes].sort((a, b) => a.name.localeCompare(b.name));

export const filterByCuisine = (recipes: Recipe[], cuisine: string) =>
  recipes.filter((r) => r.cuisine === cuisine);
