// Huella profunda de cada componente del Figma "AA - Design System V2-2026",
// para detectar qué cambió entre revisiones. Se corre con la herramienta
// use_figma (Plugin API) y devuelve { "<id>": "<hash>" } por componente; se
// compara contra scripts/figma-baseline.json. Si un hash cambia, se revisa
// ese componente capa por capa. Incluye: variantes y propiedades, y en cada
// capa visible tipo, nombre, tamaño, auto-layout, radio, variables o colores
// de relleno y borde, tipografía y efectos.
// Las capas se recorren con .children y no con findAll: findAll no expande
// los hijos de instancias anidadas que Figma todavía no cargó, y la huella
// cambiaba de una corrida a otra sin cambios reales (2026-11-06).
const IDS = "19:1417,19:1472,19:1743,943:1005,943:1309,120:186,19:1172,715:612,20:849,143:7878,758:8580,139:2642,139:2671,19:2611,19:2612,140:1750,140:1753,224:4686,224:4689,911:1049,19:1082,1452:859,11:409,22:1152,16:2836,13:240,14:655,36:171,20:1816,20:1736,143:7905,758:8609,139:2553,139:2574,139:2589,16:1899,24:1244,44:230,44:2173,46:1044,943:1600,140:3330,985:411,19:2981,454:454,193:8080,149:10392,888:7036,888:7372,817:3590,364:2058,925:5286,18:888,170:168,170:297,171:61,171:76,995:7323,313:4242,224:4662,1589:10228,936:8014,936:8750,1014:657,1269:618,1309:9190,1359:15,1360:18,1360:63,1361:48,1362:167,1367:129,1370:7867,1025:2392,1432:8026,1432:8058,1433:78,1438:27,1438:37,1438:8931,1463:1415,1463:1133,1470:9092,1470:57,1483:2780,1121:347,1662:159,1664:234,1667:408,1669:1104,1669:2046,1670:60,1670:398,1666:141,1666:87,1677:431,1678:184,1678:888,1678:1024,1679:563,1699:723,1704:714,1704:715,1728:1244,1739:55,1739:148,1739:172,1751:3174,1741:1205,1741:1490,1741:1513,1741:1514,1741:1553,1742:4,1742:33,1742:46,1742:68,1742:75,1742:128,1742:538,1752:638,1752:654,1742:754,1742:768,1742:785,1752:688,1743:68,1752:984,1743:83,1743:146,1743:221,1743:333,1752:1012,1743:362,1743:425,1743:459,1744:4,1744:31,1744:165,1744:166,1744:199,1744:200,1744:229,1744:230,1744:313,1745:96,1745:114,1745:137,1746:860,1746:885,1752:1213,1753:49,1753:66,1762:270,1772:5089,1774:334,412:142,1832:290,1832:457,1832:1436,1832:1765,1854:23,1854:411,1855:246,1855:313,1855:320,1855:430,1857:317,1857:338,1857:393,1858:301,1858:334,1858:335,1861:365,1861:369,1861:400,1861:443,1861:550,1861:551,1863:859,1864:763,1864:792,1865:137,1865:158,1866:9,1866:21,1867:87,1867:88,1873:842,1873:863,1873:869,1873:2274,1873:2519,1873:2520,1874:489,1874:525,1874:540,1874:1666,1876:513,1876:514,1876:524,1877:505,1877:506,1877:549,1877:1327,1878:237,1878:238,1878:378,1879:711,1879:2039,1903:1063,1903:1360,1904:4158,1904:5000,1904:5001,1943:1642,1958:772".split(",");
const h = (s) => { let x = 5381; for (const c of s) x = ((x << 5) + x + c.charCodeAt(0)) >>> 0; return x.toString(36); };
const cache = new Map();
const vn = async (n, key) => { const b = n.boundVariables?.[key]?.[0]; if (!b) return ""; if (!cache.has(b.id)) cache.set(b.id, (await figma.variables.getVariableByIdAsync(b.id))?.name ?? "?"); return cache.get(b.id); };
const paint = (p) => (p && p.type === "SOLID" ? [p.color.r, p.color.g, p.color.b].map((x) => Math.round(x * 255)).join(".") + "@" + (p.opacity ?? 1) : p?.type ?? "");
const tree = (x, acc = []) => { acc.push(x); if ("children" in x) for (const c of x.children) tree(c, acc); return acc; };
const out = {};
for (const id of IDS) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { out[id] = "MISSING"; continue; }
  // Un set con variantes de nombre repetido hace fallar componentPropertyDefinitions.
  let defs = ""; if (n.type === "COMPONENT_SET") { try { defs = JSON.stringify(n.componentPropertyDefinitions); } catch (e) { defs = "ERR"; } }
  const parts = [n.name, defs];
  for (const v of n.type === "COMPONENT_SET" ? n.children : [n]) {
    for (const x of tree(v)) {
      let p = x, vis = true; while (p && p !== v.parent) { if (!p.visible) { vis = false; break; } p = p.parent; }
      if (!vis) continue;
      const r = [x.type, x.name, Math.round(x.width), Math.round(x.height)];
      if (x.layoutMode && x.layoutMode !== "NONE") r.push(x.layoutMode, x.paddingTop, x.paddingRight, x.paddingBottom, x.paddingLeft, x.itemSpacing, x.primaryAxisAlignItems, x.counterAxisAlignItems);
      if ("cornerRadius" in x) r.push(typeof x.cornerRadius === "number" ? x.cornerRadius : [x.topLeftRadius, x.topRightRadius, x.bottomRightRadius, x.bottomLeftRadius].join("/"));
      if (x.fills && x.fills !== figma.mixed && x.fills.length) r.push("F", await vn(x, "fills"), paint(x.fills[0]));
      if (x.strokes && x.strokes.length) r.push("S", await vn(x, "strokes"), paint(x.strokes[0]), typeof x.strokeWeight === "number" ? x.strokeWeight : "mix");
      if (x.type === "TEXT") r.push(x.characters, String(x.fontSize), JSON.stringify(x.fontName), JSON.stringify(x.lineHeight), JSON.stringify(x.letterSpacing));
      if (x.effects && x.effects.length) r.push(JSON.stringify(x.effects));
      if (x.opacity < 1) r.push("op" + x.opacity);
      parts.push(r.join("|"));
    }
  }
  out[id] = h(parts.join("\n"));
}
return out;
