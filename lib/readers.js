import crypto from "crypto";
import fs from "fs";
import path from "path";
import { promisify } from "util";
import { cookies } from "next/headers";
import { signToken, readToken } from "@/lib/auth";
import { getMongoDb, isMongoEnabled } from "@/lib/mongo";

const scrypt = promisify(crypto.scrypt);
const USERS_PATH = path.join(process.cwd(), "data", "users.json");
const COOKIE_NAME = "ttm_reader_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

async function readUsers() {
  if (isMongoEnabled()) {
    const db = await getMongoDb();
    return db.collection("users").find({}, { projection: { _id: 0 } }).toArray();
  }
  if (!fs.existsSync(USERS_PATH)) return [];
  return JSON.parse(fs.readFileSync(USERS_PATH, "utf8"));
}

async function writeUser(user) {
  if (isMongoEnabled()) {
    const db = await getMongoDb();
    await db.collection("users").insertOne({ ...user });
    return;
  }
  const users = fs.existsSync(USERS_PATH)
    ? JSON.parse(fs.readFileSync(USERS_PATH, "utf8"))
    : [];
  const tmpPath = `${USERS_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify([...users, user], null, 2), {
    encoding: "utf8",
    mode: 0o600,
  });
  fs.renameSync(tmpPath, USERS_PATH);
}

// Returns the new user, or null when the email is already registered.
export async function createReader({ name, email, password }) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = (await scrypt(password, salt, 64)).toString("hex");
  const users = await readUsers();
  if (users.some((u) => u.email === email)) return null;
  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    salt,
    hash,
    createdAt: new Date().toISOString(),
  };
  await writeUser(user);
  return user;
}

export async function verifyReader(email, password) {
  const users = await readUsers();
  const user = users.find((u) => u.email === email);
  const hash = await scrypt(password, user?.salt || "no-such-user", 64);
  if (!user) return null;
  return crypto.timingSafeEqual(hash, Buffer.from(user.hash, "hex"))
    ? user
    : null;
}

export function setReaderCookie(res, user) {
  res.cookies.set(
    COOKIE_NAME,
    signToken({
      id: user.id,
      role: "reader",
      exp: Date.now() + MAX_AGE * 1000,
    }),
    {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: MAX_AGE,
    }
  );
  return res;
}

export function clearReaderCookie(res) {
  res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
  return res;
}

export async function getReader() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  const session = readToken(token, "reader");
  if (!session) return null;
  const users = await readUsers();
  const user = users.find((u) => u.id === session.id);
  return user ? { name: user.name, email: user.email } : null;
}
