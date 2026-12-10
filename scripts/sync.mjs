import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pluginsDir = path.join(root, "plugins");
const vencordDir = process.env.VENCORD_DIR || path.join(os.homedir(), "dev", "vencord");
const userpluginsDir = path.join(vencordDir, "src", "userplugins");

if (!fs.existsSync(vencordDir)) {
    console.error(`Vencord checkout not found: ${vencordDir}`);
    console.error("Set VENCORD_DIR to its location.");
    process.exit(1);
}

fs.mkdirSync(pluginsDir, { recursive: true });
fs.mkdirSync(userpluginsDir, { recursive: true });

const wanted = new Set(
    fs.readdirSync(pluginsDir, { withFileTypes: true })
        .filter(entry => entry.isDirectory() && fs.existsSync(path.join(pluginsDir, entry.name, "index.ts")))
        .map(entry => entry.name)
);

let linked = 0;
let removed = 0;

for (const entry of fs.readdirSync(userpluginsDir, { withFileTypes: true })) {
    const linkPath = path.join(userpluginsDir, entry.name);
    if (!entry.isSymbolicLink()) continue;

    const target = path.resolve(userpluginsDir, fs.readlinkSync(linkPath));
    const managed = target === pluginsDir || target.startsWith(pluginsDir + path.sep);

    if (managed && !wanted.has(entry.name)) {
        fs.unlinkSync(linkPath);
        removed++;
    }
}

for (const name of [...wanted].sort()) {
    const target = path.join(pluginsDir, name);
    const linkPath = path.join(userpluginsDir, name);

    if (fs.existsSync(linkPath) && !fs.lstatSync(linkPath).isSymbolicLink()) {
        console.error(`Refusing to overwrite non-symlink: ${linkPath}`);
        process.exit(1);
    }

    if (fs.lstatSync(linkPath, { throwIfNoEntry: false })?.isSymbolicLink()) {
        fs.unlinkSync(linkPath);
    }

    fs.symlinkSync(target, linkPath, "dir");
    linked++;
}

console.log(`Synced ${linked} plugin(s) into ${userpluginsDir}`);
if (removed) console.log(`Removed ${removed} stale link(s)`);
