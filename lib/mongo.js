import { MongoClient } from "mongodb";

export function isMongoEnabled() {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim());
}

function resolveDbName(uri) {
  try {
    const cleaned = uri.replace(/^mongodb(\+srv)?:\/\//, "http://");
    const parsed = new URL(cleaned);
    const name = parsed.pathname.replace(/^\/+/, "").split("/")[0];
    return name || process.env.MONGODB_DB || "thetimesofmsme";
  } catch {
    return process.env.MONGODB_DB || "thetimesofmsme";
  }
}

export async function getMongoDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!globalThis._ttmMongoClientPromise) {
    const client = new MongoClient(uri);
    globalThis._ttmMongoClientPromise = client.connect();
  }

  const client = await globalThis._ttmMongoClientPromise;
  return client.db(resolveDbName(uri));
}
