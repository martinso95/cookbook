# Data model (every recipe belongs to a user)

Not built yet. Remove this file once the database schema exists.

| Table | Fields |
|---|---|
| recipe | id, owner, title (required), description, category, cuisine, yield_amount, yield_unit, total_minutes, source, notes, photo_key, photo_width, photo_height, created_at, updated_at |
| ingredient | recipe, quantity, max_quantity, unit, name, note, position |
| step | recipe, text, position |
| recipe_tag | recipe, tag (predefined value) |

Auth tables are managed by Better Auth. Quantity and unit may be empty ("salt to taste"). Ingredient names are free text. No groups. Oven temperature stays in step text. Add a maintained search column and indexes.
Later, without reshaping: timers, cooking log, ratings, nutrition, more photos.

## Predefined lists
Owned by the code: one TypeScript file is the single source for forms, filters, validation and types. The database stores the value as text and rejects values not in the list. No lookup tables; changing a list is a code change, plus a migration for the database check. Never free text. Lists can change until delivery 3.
- Category (one): Breakfast, Main, Side, Soup, Salad, Snack, Dessert, Bread, Sauce, Drink, Other
- Cuisine (optional, one): American, British, Chinese, French, Greek, Indian, Italian, Japanese, Korean, Mexican, Middle Eastern, Portuguese, Spanish, Swedish, Thai, Turkish, Vietnamese, Other
- Tags (many): Vegetarian, Vegan, Gluten-free, Dairy-free, Nut-free, Make ahead, Freezer-friendly, No-bake, Chocolate, Fruit, Party, Holiday
- Yield unit: portions, pieces, cakes, loaves, ml, g
- Ingredient unit: g, kg, ml, l, tsp, tbsp, pieces, pinch, none
