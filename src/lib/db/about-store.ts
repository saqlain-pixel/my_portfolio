import { promises as fs } from "fs";
import path from "path";
import { AboutDocument, AboutPayload } from "@/lib/models/about";

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "about.json");

export async function readAbout(): Promise<AboutDocument | null> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as AboutDocument;
  } catch {
    return null;
  }
}

export async function writeAbout(payload: AboutPayload): Promise<AboutDocument> {
  await fs.mkdir(dataDir, { recursive: true });

  const doc: AboutDocument = {
    id: "about_page",
    ...payload,
    updated_at: new Date().toISOString(),
  };

  await fs.writeFile(filePath, JSON.stringify(doc, null, 2), "utf8");
  return doc;
}
