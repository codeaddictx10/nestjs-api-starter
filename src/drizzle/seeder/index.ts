import seedUser from "./user";
import db from "../index";

async function main() {
  await seedUser(db);
}

main()
  .then()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
