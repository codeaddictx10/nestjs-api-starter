import { Global, Module } from "@nestjs/common";
import { DRIZZLE_CLIENT } from "@common/constants";
import { ConfigService } from "@nestjs/config";
import { Pool } from "pg";
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "../../drizzle/schema";

@Global()
@Module({
  providers: [
    {
      provide: DRIZZLE_CLIENT,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const databaseUrl = configService.getOrThrow<string>("DATABASE_URL");
        const pool = new Pool({
          connectionString: databaseUrl,
          ssl: process.env.NODE_ENV === "production" ? true : undefined,
        });
        return drizzle(pool, { schema }) as NodePgDatabase<typeof schema>;
      },
    },
  ],
  exports: [DRIZZLE_CLIENT],
})
export class DrizzleModule { }
