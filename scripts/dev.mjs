import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const sync = spawnSync(process.execPath, [path.join(root, "scripts", "sync.mjs")], { stdio: "inherit" });
if (sync.status !== 0) process.exit(sync.status ?? 1);

const build = spawnSync(process.execPath, [path.join(root, "scripts", "run-vencord.mjs"), "watch"], {
    stdio: "inherit",
    env: { ...process.env, VENCORD_USERPLUGINS_WATCH: "1" }
});
process.exit(build.status ?? 1);
