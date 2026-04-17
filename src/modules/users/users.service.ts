import { DrizzleDB } from "@common/@types/drizzle";
import { DRIZZLE_CLIENT } from "@common/constants";
import { Inject, Injectable } from "@nestjs/common";
import { users as USER } from "src/drizzle/schema";

@Injectable()
export class UsersService {
  constructor(@Inject(DRIZZLE_CLIENT) private readonly db: DrizzleDB) { }

  async findAll() {
    const users = await this.db
      .select({
        id: USER.id,
        name: USER.name,
        email: USER.email,
        emailVerified: USER.emailVerified,
        image: USER.image,
        createdAt: USER.createdAt,
        updatedAt: USER.updatedAt,
      })
      .from(USER);

    return users;
  }
}
