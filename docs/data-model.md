# Data model

What is not built yet. The tables that exist are in `src/features/recipes/schema.ts`. Remove each part once it is built.

- **Sign-in:** Better Auth manages its own tables. `recipe.owner_id` then points to its user table.
- **Search:** a maintained search column and indexes.
- **Photo:** the recipe gets the file's key, width and height.

Oven temperature stays in the step text, and ingredients have no groups.
Later, without reshaping: timers, cooking log, ratings, nutrition, more photos.
