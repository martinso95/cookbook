CREATE TABLE "ingredient" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"recipe_id" uuid NOT NULL,
	"position" integer NOT NULL,
	"quantity" numeric(9, 3),
	"max_quantity" numeric(9, 3),
	"unit" text,
	"name" text NOT NULL,
	"note" text,
	CONSTRAINT "ingredient_name_filled_in" CHECK (trim("ingredient"."name") <> ''),
	CONSTRAINT "ingredient_unit_allowed" CHECK ("ingredient"."unit" in ('g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'pieces', 'pinch')),
	CONSTRAINT "ingredient_quantity_positive" CHECK ("ingredient"."quantity" > 0),
	CONSTRAINT "ingredient_max_quantity_above_quantity" CHECK ("ingredient"."max_quantity" is null or coalesce("ingredient"."max_quantity" > "ingredient"."quantity", false))
);
--> statement-breakpoint
CREATE TABLE "recipe" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner_id" text NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"category" text,
	"cuisine" text,
	"yield_amount" integer,
	"yield_unit" text,
	"total_minutes" integer,
	"source" text,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "recipe_title_filled_in" CHECK (trim("recipe"."title") <> ''),
	CONSTRAINT "recipe_category_allowed" CHECK ("recipe"."category" in ('Breakfast', 'Main', 'Side', 'Soup', 'Salad', 'Snack', 'Dessert', 'Bread', 'Sauce', 'Drink', 'Other')),
	CONSTRAINT "recipe_cuisine_allowed" CHECK ("recipe"."cuisine" in ('American', 'British', 'Chinese', 'French', 'Greek', 'Indian', 'Italian', 'Japanese', 'Korean', 'Mexican', 'Middle Eastern', 'Portuguese', 'Spanish', 'Swedish', 'Thai', 'Turkish', 'Vietnamese', 'Other')),
	CONSTRAINT "recipe_yield_unit_allowed" CHECK ("recipe"."yield_unit" in ('portions', 'pieces', 'cakes', 'loaves', 'ml', 'g')),
	CONSTRAINT "recipe_yield_amount_positive" CHECK ("recipe"."yield_amount" > 0),
	CONSTRAINT "recipe_yield_complete" CHECK (("recipe"."yield_amount" is null) = ("recipe"."yield_unit" is null)),
	CONSTRAINT "recipe_total_minutes_positive" CHECK ("recipe"."total_minutes" > 0)
);
--> statement-breakpoint
CREATE TABLE "recipe_tag" (
	"recipe_id" uuid NOT NULL,
	"tag" text NOT NULL,
	CONSTRAINT "recipe_tag_recipe_id_tag_pk" PRIMARY KEY("recipe_id","tag"),
	CONSTRAINT "recipe_tag_allowed" CHECK ("recipe_tag"."tag" in ('Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Make ahead', 'Freezer-friendly', 'No-bake', 'Chocolate', 'Fruit', 'Party', 'Holiday'))
);
--> statement-breakpoint
CREATE TABLE "step" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"recipe_id" uuid NOT NULL,
	"position" integer NOT NULL,
	"text" text NOT NULL,
	CONSTRAINT "step_text_filled_in" CHECK (trim("step"."text") <> '')
);
--> statement-breakpoint
ALTER TABLE "ingredient" ADD CONSTRAINT "ingredient_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_tag" ADD CONSTRAINT "recipe_tag_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "step" ADD CONSTRAINT "step_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "ingredient_recipe_id_index" ON "ingredient" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX "recipe_owner_id_index" ON "recipe" USING btree ("owner_id");--> statement-breakpoint
CREATE INDEX "step_recipe_id_index" ON "step" USING btree ("recipe_id");