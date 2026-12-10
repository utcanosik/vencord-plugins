import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templatesDir = path.join(root, "templates");
const pluginsDir = path.join(root, "plugins");

const raw = process.argv[2];
if (!raw) {
    console.error("Usage: pnpm new <plugin-name>");
    console.error("Example: pnpm new my-cool-plugin");
    process.exit(1);
}

if (!/^[a-zA-Z][a-zA-Z0-9-]*$/.test(raw)) {
    console.error("Plugin name must start with a letter and contain only letters, digits and dashes.");
    process.exit(1);
}

const toPascal = value => value
    .split("-")
    .filter(Boolean)
    .map(part => part[0].toUpperCase() + part.slice(1))
    .join("");

const toCamel = value => {
    const pascal = toPascal(value);
    return pascal[0].toLowerCase() + pascal.slice(1);
};

const folder = toCamel(raw);
const pluginName = toPascal(raw);
const targetDir = path.join(pluginsDir, folder);

if (fs.existsSync(targetDir)) {
    console.error(`Plugin already exists: ${path.relative(root, targetDir)}`);
    process.exit(1);
}

const author = process.env.VENCORD_AUTHOR || os.userInfo().username;
const templateFile = path.join(templatesDir, "devTemplate", "index.ts");
const source = fs.readFileSync(templateFile, "utf8")
    .replaceAll("__NAME__", pluginName)
    .replaceAll("__AUTHOR__", author);

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(path.join(targetDir, "index.ts"), source);

console.log(`Created ${path.relative(root, targetDir)}/index.ts`);
console.log(`Next: edit it, then run \`pnpm sync && pnpm build\`.`);
