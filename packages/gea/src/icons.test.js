import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as Icons from "@mui/icons-material";

// MUI v9 renombró o quitó íconos y un import viejo llega como undefined sin
// error (el componente cae en su ícono por defecto o rompe en el proyecto).
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.jsx?$/.test(f)) files.push(p); } };
walk(path.join(__dirname));

describe("íconos de @mui/icons-material", () => {
  it("todos los imports existen en la versión instalada", () => {
    const missing = [];
    for (const f of files) {
      const src = fs.readFileSync(f, "utf8");
      for (const m of src.matchAll(/import\s*\{([^}]+)\}\s*from\s*"@mui\/icons-material"/g)) {
        for (const raw of m[1].split(",")) {
          const name = raw.trim().split(/\s+as\s+/)[0];
          if (name && !(name in Icons)) missing.push(`${path.basename(f)}: ${name}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});
