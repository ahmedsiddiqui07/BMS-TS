import bcrypt from "bcrypt";
import { seedUniqueRecords } from "../../helper/seed";
import { users } from "../schema/user";

export async function seedAdminAndLibrarian() {
  const seedUsers = [
    {
      name: "Librarian",
      email: "librarian@gmail.com",
      password: await bcrypt.hash("Ahmed123$", 10),
      roleId: 2,
    },
    {
      name: "Admin",
      email: "admin@gmail.com",
      password: await bcrypt.hash("Ahmed123$", 10),
      roleId: 3,
    },
    {
      name: "Super Admin",
      email: "super_admin@gmail.com",
      password: await bcrypt.hash("Ahmed123$", 10),
      roleId: 4,
    },
  ];

  await seedUniqueRecords({
    table: users,
    uniqueColumn: users.email,
    records: seedUsers,
  });
}
