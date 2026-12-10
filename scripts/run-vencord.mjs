import { spawnSync } from "node:child_process";
import path from "node:path";
import os from "node:os";

const vencordDir = process.env.VENCORD_DIR || path.join(os.homedir(), "dev", "vencord");
const args = process.argv.slice(2);

if (!args.length) {
    console.error("Usage: node scripts/run-vencord.mjs <pnpm args...>");
    process.exit(1);
}

const result = spawnSync("pnpm", args, {
    cwd: vencordDir,
    stdio: "inherit",
    env: process.env
});

process.exit(result.status ?? 1);
