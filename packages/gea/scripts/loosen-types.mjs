// tsc infiere las props de cada componente desde el JSX: las que no tienen
// default quedan como obligatorias (`sx: any`) aunque el componente no las
// necesite. Hasta tener tipos escritos (JSDoc o TS), las dejamos todas
// opcionales en los .d.ts: mejor un tipo laxo que uno que exige props de más.
import fs from "node:fs";
import path from "node:path";

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".d.ts") ? [path.join(dir, e.name)] : []));

let touched = 0;
for (const file of walk(process.argv[2] || "dist/types")) {
  const src = fs.readFileSync(file, "utf8");
  // Bloque de props de un componente: `export function X({ … }: {` … `}): …`
  const out = src.replace(/(export (?:declare )?function \w+\(\{[^)]*?\}: \{\n)([\s\S]*?)(\n\}\)(?:: [^\n]+)?;)/g, (_, head, body, tail) =>
    head + body.replace(/^(    )(\w+|"[^"]+"): /gm, "$1$2?: ") + tail,
  )
    // forwardRef sin JSDoc: tsc no infiere props y el componente no acepta ninguna
    .replace(/ForwardRefExoticComponent<React\.RefAttributes<any>>/g, "ForwardRefExoticComponent<{ [prop: string]: any } & React.RefAttributes<any>>")
    // Un `@param {tipo} prop` en el JSDoc de un componente hace que tsc tipe TODO
    // el objeto de props con ese tipo (`({ mode, … }: "light" | "dark")`). Hasta
    // que el JSDoc use la forma `props.mode`, rearmamos el tipo con los nombres.
    .replace(/(export (?:declare )?function \w+\(\{)([^)]*?)(\}: )(?!\{)[^)]*\)/g, (_, head, names, colon) => {
      const props = names.split(",").map((n) => n.trim()).filter(Boolean);
      const fields = props.filter((n) => !n.startsWith("...")).map((n) => `${n.split(":")[0].trim()}?: any;`);
      if (props.some((n) => n.startsWith("..."))) fields.push("[prop: string]: any;");
      return `${head}${names}${colon}{ ${fields.join(" ")} })`;
    });
  if (out !== src) { fs.writeFileSync(file, out); touched++; }
}
console.log(`loosen-types: ${touched} archivos`);
