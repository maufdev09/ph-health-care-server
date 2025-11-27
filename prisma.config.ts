import "dotenv/config";
import { defineConfig,} from "prisma/config";
import type { PrismaConfig } from "prisma";



export default defineConfig({
  schema: "prisma/schema",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: process.env.DATABASE_URL,
  },
} as PrismaConfig);
