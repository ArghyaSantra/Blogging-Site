// controllers/auth.controller.js
import { db } from "../db/client.js";
import { users, sessions } from "../db/schema/index.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { generateSessionToken } from "../utils/session.js";
import { eq, sql } from "drizzle-orm";
/*import { sql } from "drizzle-orm";

await db.execute(sql`
  INSERT INTO users (name, email, hashed_password)
  VALUES (${name}, ${email}, ${hashedPassword})
`);*/
/*export async function signUp(req, res) {
  console.log("DB URL:", process.env.DATABASE_URL);

  const { email, password, name } = req.body;
  console.log({ email, password, name });

  // 1️⃣ Check if email already exists
  const existingUser = await db.query.users?.findFirst({
    where: eq(users.email, email),
  });

  console.log({ existingUser });
  if (existingUser) {
    return res.status(409).json({
      message: "Email is already registered",
    });
  }

  const hashedPassword = await hashPassword(password);

  const [user] = await db
    .insert(users)
    .values({ email, name, hashedPassword })
    .returning();

  const token = generateSessionToken();

  await db.insert(sessions).values({
    userId: user.id,
    token,
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30), // 30 days
  });

  res
    .cookie("session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // true in prod
    })
    .json({ user });
}*/
export async function signUp(req, res) {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Missing credentials" });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await db.query.users?.findFirst({
      where: eq(users.email, normalizedEmail),
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    const hashedPassword = await hashPassword(password);

    const result = await db
      .insert(users)
      .values({ name, email, hashedPassword })
      .returning();

    const user = result[0]; // ✅ safe

    const token = generateSessionToken();

    await db.insert(sessions).values({
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
    });

    const { hashedPassword: _, ...safeUser } = user;

    res
      .cookie("session", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
      })
      .json({ user: safeUser });
  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    res.status(500).json({ message: "Signup failed" });
  }
}

export async function signIn(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    console.log({ normalizedEmail });
    // 1️⃣ Find user
    const user = await db.query.users.findFirst({
      where: eq(users.email, normalizedEmail),
    });

    console.log({ password, user });

    if (!user || !user.hashedPassword) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // 2️⃣ Verify password
    const isValid = await verifyPassword(password, user.hashedPassword);

    if (!isValid) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // 3️⃣ Create session
    const token = generateSessionToken();

    await db.insert(sessions).values({
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30), // 30 days
    });

    // 4️⃣ Remove sensitive fields
    const { hashedPassword: _, ...safeUser } = user;

    // 5️⃣ Set cookie
    res
      .cookie("session", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false, // true in prod
      })
      .json({ user: safeUser });
  } catch (err) {
    console.error("SIGN IN ERROR:", err);
    res.status(500).json({ message: "Sign in failed" });
  }
}
