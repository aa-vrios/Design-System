import React from "react";

// Ícono con dos estilos (regla del DS, 2026-10-27): Outlined en reposo y en
// hover; Filled cuando el control está presionado (:active) o seleccionado
// (aria-pressed / aria-selected / aria-checked / aria-current / .Mui-selected).
// Las reglas de CSS van en GlobalStyles de AAProvider (stateIconStyles), así
// funciona dentro de cualquier control: AAButton (startIcon/endIcon), AAChip,
// enlaces de navegación, etc. icon y activeIcon aceptan un componente de
// ícono (HomeOutlined) o un elemento (<HomeOutlined />).
const render = (I, props) => (React.isValidElement(I) ? React.cloneElement(I, { fontSize: "inherit", ...props }) : I ? <I fontSize="inherit" {...props} /> : null);

export const AAStateIcon = ({ icon, activeIcon, className, ...props }) => {
  if (!activeIcon) return render(icon, { className, ...props });
  return (
    <span className={["aa-state-icon", className].filter(Boolean).join(" ")} aria-hidden>
      <span className="aa-icon-rest">{render(icon, props)}</span>
      <span className="aa-icon-active">{render(activeIcon, props)}</span>
    </span>
  );
};

const ON = ':is(button, a, [role="button"], [role="tab"], [role="radio"], [role="checkbox"], [role="menuitem"], [role="link"]):is(:active, [aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="page"], [aria-current="true"], .Mui-selected)';
export const stateIconStyles = {
  ".aa-state-icon": { display: "inline-flex", alignItems: "center", justifyContent: "center", lineHeight: 0 },
  ".aa-state-icon > span": { display: "inline-flex" },
  ".aa-state-icon > .aa-icon-active": { display: "none" },
  [`${ON} .aa-state-icon > .aa-icon-rest`]: { display: "none" },
  [`${ON} .aa-state-icon > .aa-icon-active`]: { display: "inline-flex" },
};
