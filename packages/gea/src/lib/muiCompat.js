// MUI 5 todavía no tiene algunos slots (input de Checkbox/Radio, paper de
// Dialog/Drawer, listbox de Autocomplete): ahí los atributos van por la prop
// vieja (inputProps, PaperProps, ListboxProps). MUI 9 ya no acepta las viejas,
// así que se elige según la versión instalada. Uso:
//   <Radio {...slots({ input: { "aria-label": nombre } }, { input: "inputProps" })} />
import { major } from "@mui/material/version";

export const slots = (slotProps, legacy) => {
  if (major >= 6) return { slotProps };
  const out = { slotProps: { ...slotProps } };
  for (const [slot, prop] of Object.entries(legacy)) {
    if (slot in out.slotProps) {
      out[prop] = out.slotProps[slot];
      delete out.slotProps[slot];
    }
  }
  // Checkbox/Radio de MUI 5 no conocen slotProps: vacío, no se pasa (llegaría al DOM)
  if (!Object.keys(out.slotProps).length) delete out.slotProps;
  return out;
};
