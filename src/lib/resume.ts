import { existsSync } from "node:fs";
import { join } from "node:path";

export const RESUME_PATH = "/resume.pdf";

/** True once `public/resume.pdf` exists. Checked when pages are built. */
export function hasResume() {
  return existsSync(join(process.cwd(), "public", "resume.pdf"));
}
