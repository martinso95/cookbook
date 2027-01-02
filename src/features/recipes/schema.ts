import { type AnyColumn, type SQL, sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  numeric,
  pgTable,
  // biome-ignore lint/suspicious/noDeprecatedImports: only the older way of calling it is deprecated, and that is not used here.
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import {
  categories,
  cuisines,
  ingredientUnits,
  tags,
  yieldUnits,
} from "./recipe-options";

// The allowed values become part of the table definition, where parameters are
// not possible. That makes sql.raw necessary, and safe: the lists are our own.
function isOneOf(column: AnyColumn, values: readonly string[]): SQL {
  const list = values.map((value) => `'${value}'`).join(", ");
  return sql`${column} in (${sql.raw(list)})`;
}

// Rejects empty text and text with only spaces.
function isFilledIn(column: AnyColumn): SQL {
  return sql`trim(${column}) <> ''`;
}

export const recipe = pgTable(
  "recipe",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: text("owner_id").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    category: text("category", { enum: categories }),
    cuisine: text("cuisine", { enum: cuisines }),
    yieldAmount: integer("yield_amount"),
    yieldUnit: text("yield_unit", { enum: yieldUnits }),
    totalMinutes: integer("total_minutes"),
    source: text("source"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("recipe_owner_id_index").on(table.ownerId),
    check("recipe_title_filled_in", isFilledIn(table.title)),
    check("recipe_category_allowed", isOneOf(table.category, categories)),
    check("recipe_cuisine_allowed", isOneOf(table.cuisine, cuisines)),
    check("recipe_yield_unit_allowed", isOneOf(table.yieldUnit, yieldUnits)),
    check("recipe_yield_amount_positive", sql`${table.yieldAmount} > 0`),
    check(
      "recipe_yield_complete",
      sql`(${table.yieldAmount} is null) = (${table.yieldUnit} is null)`,
    ),
    check("recipe_total_minutes_positive", sql`${table.totalMinutes} > 0`),
  ],
);

export const ingredient = pgTable(
  "ingredient",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    position: integer("position").notNull(),
    // Empty for ingredients like "salt to taste".
    quantity: numeric("quantity", { precision: 9, scale: 3, mode: "number" }),
    // The upper end of a range: 2 to 3 eggs.
    maxQuantity: numeric("max_quantity", {
      precision: 9,
      scale: 3,
      mode: "number",
    }),
    unit: text("unit", { enum: ingredientUnits }),
    name: text("name").notNull(),
    note: text("note"),
  },
  (table) => [
    index("ingredient_recipe_id_index").on(table.recipeId),
    check("ingredient_name_filled_in", isFilledIn(table.name)),
    check("ingredient_unit_allowed", isOneOf(table.unit, ingredientUnits)),
    check("ingredient_quantity_positive", sql`${table.quantity} > 0`),
    // Without coalesce, a maximum without a quantity would be accepted:
    // comparing with an empty value does not count as breaking the rule.
    check(
      "ingredient_max_quantity_above_quantity",
      sql`${table.maxQuantity} is null or coalesce(${table.maxQuantity} > ${table.quantity}, false)`,
    ),
  ],
);

export const step = pgTable(
  "step",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    position: integer("position").notNull(),
    text: text("text").notNull(),
  },
  (table) => [
    index("step_recipe_id_index").on(table.recipeId),
    check("step_text_filled_in", isFilledIn(table.text)),
  ],
);

export const recipeTag = pgTable(
  "recipe_tag",
  {
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    tag: text("tag", { enum: tags }).notNull(),
  },
  (table) => [
    // A recipe can have each tag only once.
    primaryKey({ columns: [table.recipeId, table.tag] }),
    check("recipe_tag_allowed", isOneOf(table.tag, tags)),
  ],
);
