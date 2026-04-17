import { Controller, Get } from "@nestjs/common";
import { Session, UserSession } from "@thallesp/nestjs-better-auth";
import { auth } from "src/better-auth/auth";
import { UsersService } from "./users.service";

@Controller({ path: "users", version: "1" })
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  /**
   * Get all users
   * @remarks This operation allows you to create a new user.
   * @throws {500} Internal Server Error - Something went wrong
   * @throws {400} Bad Request - Invalid request parameters
   */
  @Get()
  async getUsers() {
    return await this.usersService.findAll();
  }

  @Get("me")
  getCurrentUser(@Session() session: UserSession<typeof auth>) {
    return session.user;
  }
}
