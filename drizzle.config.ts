import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/features/*/schema.ts",
  out: "./drizzle",
  // A direct connection: changing tables does not work reliably through
  // Neon's connection pool. Only needed for migrating, not for generating.
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED ?? "" },
});
