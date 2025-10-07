import { seedRoles } from "./001-roles";
import { seedAdminAndLibrarian } from "./002-users";

(async () => {
  try {
    console.log("Starting seeding...");
    await seedRoles();
    await seedAdminAndLibrarian();
    console.log("Seeding completed!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
})();
