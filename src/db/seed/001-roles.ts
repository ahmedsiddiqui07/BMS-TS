import { seedUniqueRecords } from "../../helper/seed";
import { roles } from "../schema/role";

export async function seedRoles() {
  const baseRoles = [
    { name: "user" },
    { name: "librarian" },
    { name: "admin" },
    { name: "super_admin" },
  ];

  await seedUniqueRecords({table:roles, uniqueColumn:roles.name, records:baseRoles});
}
