import "dotenv/config";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APP_NAME } from "@common/constants";
import db from "../drizzle";

const baseURL = process.env.BETTER_AUTH_URL;
const trustedOrigins = [
  baseURL,
  ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS?.split(",").map((origin) =>
    origin.trim(),
  ) ?? []),
].filter((origin): origin is string => Boolean(origin));

export const auth = betterAuth({
  appName: APP_NAME,
  baseURL,
  hooks: {},
  databaseHooks: {},
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  trustedOrigins,
  advanced: {
    database: {
      generateId: "serial",
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  user: {
    modelName: "users",
  },
});
