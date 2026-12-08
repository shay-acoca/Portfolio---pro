// Builds the public portfolio as static files in out/ (no admin page, no API routes).
// Folders starting with "_" are ignored by the Next.js router, so the server-only parts
// are set aside for the duration of the build and always put back.
import { execSync } from "node:child_process"
import { existsSync, renameSync } from "node:fs"

const aside = [["app/api", "app/_api"], ["app/admin", "app/_admin"]]
for (const [from, to] of aside) if (existsSync(from)) renameSync(from, to)
try {
  execSync("next build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } })
} finally {
  for (const [from, to] of aside) if (existsSync(to)) renameSync(to, from)
}
