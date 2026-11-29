import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const requiredFiles = [
  "package.json",
  "docker-compose.yml",
  ".env.example",
  "apps/api/package.json",
  "apps/api/tsconfig.json",
  "apps/api/src/server.ts",
  "apps/web/package.json",
  "apps/web/tsconfig.json",
  "apps/web/vite.config.ts",
  "apps/web/index.html",
  "apps/web/src/main.tsx",
  "apps/web/src/App.tsx"
];

const missing = requiredFiles.filter((file) => !existsSync(resolve(root, file)));
if (missing.length > 0) {
  console.error("Fichiers manquants :", missing.join(", "));
  process.exit(1);
}

for (const file of ["package.json", "apps/api/package.json", "apps/api/tsconfig.json", "apps/web/package.json", "apps/web/tsconfig.json"]) {
  try {
    JSON.parse(readFileSync(resolve(root, file), "utf8"));
  } catch (error) {
    console.error(`JSON invalide : ${file}`, error);
    process.exit(1);
  }
}

console.log(`Contrôle du squelette réussi : ${requiredFiles.length} fichiers requis trouvés et fichiers JSON valides.`);
