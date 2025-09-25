export type Recipe = {
  id: number;
  name: string;
  cuisine?: string;
  difficulty?: string;
  mealType: string[];
  image?: string;

  caloriesPerServing?: number;
  servings?: number;
  ingredients?: string[];
  instructions?: string[];
  prepTimeMinutes?: number;
  cookTimeMinutes?: number;
  rating?: number;
  reviewCount?: number;
  tags?: string[];
  userId?: number;
};

export type RecipeSearchResponse = {
  recipes: Recipe[];
};
