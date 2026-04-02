import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default async function fetchUploadedFiles() {
  try {
    const files = await fs.readdir(path.join(__dirname, "..", "files"));
    return files;
  } catch (error) {
    console.log(error);
  }
}
