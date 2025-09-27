import { configureStore } from "@reduxjs/toolkit";
import { recipesApi } from "../features/recipes/recipesApi";
import favoriteReducer from "../features/favorites/favoritesSlice";

function loadFavorites(): { items: { id: number; title: string }[] } {
  const favorites = localStorage.getItem("favorites");
  return { items: favorites ? JSON.parse(favorites) : [] };
}

export const store = configureStore({
  reducer: {
    favorites: favoriteReducer,
    [recipesApi.reducerPath]: recipesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(recipesApi.middleware),
  preloadedState: {
    favorites: loadFavorites(),
  },
});

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("favorites", JSON.stringify(state.favorites.items));
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
