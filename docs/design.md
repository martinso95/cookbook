# Design

What is not built yet. Remove each part once it is built.

## Behavior
- Header: logo, "Cookbook", New, settings cog.
- Search: title, ingredients, tags, notes; typo tolerant; keeps old results dimmed while loading. Filter state lives in the URL and survives back navigation.
- Filters: phone = full panel behind "Filters (n)"; desktop = sidebar. A recipe must match every group in use. Category and cuisine: any selected value (a recipe has only one of each). Tags: all selected values. Total time: one choice (up to 30 min, 1 h, 4 h).
- Sort: newest (default), recently edited, name, total time.
- Cards: fixed image ratio, title and details one line with ellipsis. Category, cuisine, time.
- Recipe view has no checkboxes.
- Recipe: phone tabs Ingredients | Steps with the same header (photo, title, details, description, yield) on both tabs; desktop photo centered on top, two columns below. Notes and source shown. Scaling changes amounts only, rounded sensibly; hidden when the recipe has no yield. Buttons change the yield by 1, or by 50 for g and ml, and never reach zero.
- Editor: phone tabs Details | Ingredients | Steps (save covers all); desktop side by side. Ingredient row: quantity, optional maximum quantity (for "2-3"), unit (select from the predefined list), name, note. Up/down and remove per row. Delete recipe with confirmation. Warn on unsaved changes.
- States: skeleton for list and recipe, sharing the real layout; button spinner for actions; progress for upload; no recipes; no matches; not found; something went wrong; inline form errors.
- Photo on desktop: natural shape, centered, with a maximum height, never cropped or upscaled.

## To confirm
- Colors on a real phone.
- Logo: closed book drawing, not finally approved.
- Layout of maximum quantity and note in the editor on a phone: show the owner in delivery 5.
