// prisma.config.ts  (or prisma.config.mjs if using ESM-only)
import { defineConfig } from '@prisma/config';

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL,  // used for migrations / introspection
  },
});