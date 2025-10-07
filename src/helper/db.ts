
import { db } from "../db";
import { users } from "../db/schema/user";
import { eq, sql } from "drizzle-orm";
import { GoogleVerifyFn, User } from "../types/type";


export const registerWithGoogle: GoogleVerifyFn = async (
  req,
  accessToken,
  refreshToken,
  profile,
  done,
):Promise<void> => {
  try {
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.providerId, profile.id))
      .limit(1);

    let user: User;

    if (existingUser.length > 0) {
      user = existingUser[0];
    } else {
      // Create new user
      const inserted = await db
        .insert(users)
        .values({
          providerId: profile.id,
          oauthProvider: "google",
          name: profile.displayName,
          email: profile.emails?.[0]?.value ?? "",
          roleId: 1,
          isActive: true,
        })
        .returning();

      user = inserted[0];
    }

    return done(null, { id: user.id });
  } catch (err) {
    return done(err, undefined);
  }
};

export async function checkDbConnection(): Promise<void> {
  try {
    await db.execute(sql`SELECT 1`);
    console.log("✅ Database connected successfully");
  } catch (err: any) {
    console.error("❌ Database connection failed:", err.message);
    throw err;
  }
}
