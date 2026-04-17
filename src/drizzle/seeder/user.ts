import { NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "../schema";

export default async function seedUser(db: NodePgDatabase<typeof schema>) {
  await Promise.all(
    Array.from(
      { length: 100 },
      async (_, i) =>
        new Promise((resolve) => {
          resolve(() => console.log(`Seeding user ${i + 1}`));
        }),
    ),
  );
}
