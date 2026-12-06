// Runs an npm script in every package, in dependency order.
// Replaces `pnpm -r`, whose run-state files exceed Windows MAX_PATH in deep folders.
import { spawnSync } from "node:child_process";

const script = process.argv[2];
const order = ["core", "parts", "export", "react"];
for (const pkg of order) {
  const r = spawnSync("npm", ["run", "--silent", script], { cwd: `packages/${pkg}`, stdio: "inherit", shell: true });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
