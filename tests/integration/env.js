import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "../..");

dotenv.config({
  path: path.join(projectRoot, "src", ".env.test"),
  override: true,
});

export const PORT = process.env.PORT || "3001";
export const BASE_URL = `http://localhost:${PORT}`;