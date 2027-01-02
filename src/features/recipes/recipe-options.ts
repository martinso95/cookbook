// The values a recipe can choose from. Forms, filters and database rules all
// use these lists. After a change, create a migration: the database rejects
// values it does not know.

export const categories = [
  "Breakfast",
  "Main",
  "Side",
  "Soup",
  "Salad",
  "Snack",
  "Dessert",
  "Bread",
  "Sauce",
  "Drink",
  "Other",
] as const;

export const cuisines = [
  "American",
  "British",
  "Chinese",
  "French",
  "Greek",
  "Indian",
  "Italian",
  "Japanese",
  "Korean",
  "Mexican",
  "Middle Eastern",
  "Portuguese",
  "Spanish",
  "Swedish",
  "Thai",
  "Turkish",
  "Vietnamese",
  "Other",
] as const;

export const tags = [
  "Vegetarian",
  "Vegan",
  "Gluten-free",
  "Dairy-free",
  "Nut-free",
  "Make ahead",
  "Freezer-friendly",
  "No-bake",
  "Chocolate",
  "Fruit",
  "Party",
  "Holiday",
] as const;

export const yieldUnits = [
  "portions",
  "pieces",
  "cakes",
  "loaves",
  "ml",
  "g",
] as const;

export const ingredientUnits = [
  "g",
  "kg",
  "ml",
  "l",
  "tsp",
  "tbsp",
  "pieces",
  "pinch",
] as const;
