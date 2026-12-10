import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { MongoClient } from "mongodb";

export interface StoredSubmission {
  id: string;
  type: "contact" | "project_inquiry";
  createdAt: string;
  data: Record<string, unknown>;
}

let cachedClient: MongoClient | null = null;

async function getMongoCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!cachedClient) {
    cachedClient = new MongoClient(uri);
    await cachedClient.connect();
  }
  const dbName = process.env.MONGODB_DB_NAME || "clarixforge_agency";
  return cachedClient.db(dbName).collection("submissions");
}

/**
 * Persists a validated lead/inquiry to MongoDB if MONGODB_URI is configured,
 * otherwise falls back to a local JSON file in .data/submissions.json.
 */
export async function saveSubmission(
  type: "contact" | "project_inquiry",
  data: Record<string, unknown>
): Promise<{ storage: "mongodb" | "local_json" | "memory_only"; id: string }> {
  const record: StoredSubmission = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    type,
    createdAt: new Date().toISOString(),
    data,
  };

  try {
    const col = await getMongoCollection();
    if (col) {
      await col.insertOne(record);
      return { storage: "mongodb", id: record.id };
    }
  } catch (err) {
    console.error("[storage] MongoDB insert failed, falling back to local store:", err);
  }

  const baseDir = process.env.VERCEL ? os.tmpdir() : process.cwd();
  const dataDir = path.join(baseDir, ".data");
  const filePath = path.join(dataDir, "submissions.json");

  try {
    await fs.mkdir(dataDir, { recursive: true });

    let existing: StoredSubmission[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf8");
      existing = JSON.parse(raw) as StoredSubmission[];
    } catch {
      existing = [];
    }

    existing.push(record);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
    return { storage: "local_json", id: record.id };
  } catch (err) {
    console.warn("[storage] Local fallback skipped (read-only/serverless env):", err);
    return { storage: "memory_only", id: record.id };
  }
}
