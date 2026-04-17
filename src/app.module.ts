import { Module } from "@nestjs/common";
import { HealthModule } from "@modules/health/health.module";
import { UsersModule } from "@modules/users/users.module";
import { DrizzleModule } from "./core/drizzle/drizzle.module";
import { ConfigModule } from "@nestjs/config";
import { LoggerModule } from "@core/logger";
import { AuthModule } from "@thallesp/nestjs-better-auth";
import { auth } from "./better-auth/auth";
@Module({
  imports: [
    HealthModule,
    UsersModule,
    DrizzleModule,
    LoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule.forRoot({ auth }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
