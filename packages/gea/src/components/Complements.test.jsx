// Complementos de MUI (1.29.0): Avatar Group, Count Badge, Skeleton,
// Bottom Navigation, Progress Circle, Split Button y FAB extendido.
import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent, within } from "@testing-library/react";
import { AAProvider } from "../lib/AAProvider";
import { AAAvatarGroup, AACountBadge, AASkeleton, AASkeletonGroup, AABottomNavigation, AAProgressCircle, AASplitButton, AAFab } from "../index";

afterEach(cleanup);
const wrap = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAAvatarGroup", () => {
  it("muestra max-1 avatares y +N", () => {
    wrap(<AAAvatarGroup max={3} people={[{ name: "A B" }, { name: "C D" }, { name: "E F" }, { name: "G H" }, { name: "I J" }]} />);
    const g = screen.getByRole("group", { name: "5 personas" });
    expect(within(g).getByRole("img", { name: "A B" })).toBeTruthy();
    expect(within(g).getByRole("img", { name: "y 3 más" })).toBeTruthy();
    expect(within(g).queryByRole("img", { name: "E F" })).toBeNull();
  });
});

describe("AACountBadge", () => {
  it("tope 99+ y oculto en 0", () => {
    const { container, rerender } = wrap(<AACountBadge count={120} label="120 mensajes"><span>x</span></AACountBadge>);
    expect(container.querySelector("[data-count-badge]").textContent).toBe("99+");
    expect(screen.getByText("120 mensajes")).toBeTruthy();
    rerender(<AAProvider><AACountBadge count={0}><span>x</span></AACountBadge></AAProvider>);
    expect(container.querySelector("[data-count-badge]")).toBeNull();
  });
});

describe("AASkeleton", () => {
  it("párrafo con N líneas y grupo con aria-busy", () => {
    const { container } = wrap(<AASkeletonGroup><AASkeleton lines={3} /></AASkeletonGroup>);
    expect(container.querySelectorAll("[data-skeleton]")).toHaveLength(3);
    expect(container.querySelector("[aria-busy='true']")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Cargando…");
  });
});

describe("AABottomNavigation", () => {
  it("marca el activo y avisa el cambio", () => {
    const fn = vi.fn();
    wrap(<AABottomNavigation value="a" onChange={fn} items={[{ key: "a", label: "Buscar" }, { key: "b", label: "Favoritos", badge: 2, badgeLabel: "2 nuevos" }]} />);
    const nav = screen.getByRole("navigation", { name: "Navegación principal" });
    expect(within(nav).getByRole("button", { name: "Buscar" }).getAttribute("aria-current")).toBe("page");
    fireEvent.click(within(nav).getByRole("button", { name: /Favoritos/ }));
    expect(fn).toHaveBeenCalledWith("b");
  });
});

describe("AAProgressCircle", () => {
  it("progressbar con valor", () => {
    wrap(<AAProgressCircle value={65} showValue label="Perfil" />);
    const p = screen.getByRole("progressbar", { name: "Perfil" });
    expect(p.getAttribute("aria-valuenow")).toBe("65");
    expect(screen.getByText("65%")).toBeTruthy();
  });
});

describe("AASplitButton", () => {
  it("acción principal y menú de variantes", () => {
    const sel = vi.fn(); const click = vi.fn();
    wrap(<AASplitButton value="a" onSelect={sel} onClick={click} options={[{ key: "a", label: "Publicar" }, { key: "b", label: "Guardar borrador" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Publicar" }));
    expect(click).toHaveBeenCalledWith("a");
    const more = screen.getByRole("button", { name: "Más opciones" });
    fireEvent.click(more);
    expect(more.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Guardar borrador" }));
    expect(sel).toHaveBeenCalledWith("b");
  });
});

describe("AAFab extendido", () => {
  it("el texto visible es el nombre", () => {
    wrap(<AAFab label="Publicar alojamiento" />);
    expect(screen.getByRole("button", { name: "Publicar alojamiento" })).toBeTruthy();
  });
});

// Segunda tanda de complementos de MUI (1.29.0).
import { AAButtonGroup, AAToggleButtonGroup, AABackdrop, AAPopover, AATimeline, AADonutChart, AAGauge, AAStepper, AAProgressBar, AATabs, AASlider } from "../index";
import { Button } from "@mui/material";

describe("AAButtonGroup y AAToggleButtonGroup", () => {
  it("grupo con nombre y botones", () => {
    wrap(<AAButtonGroup ariaLabel="Calendario"><Button>Anterior</Button><Button>Hoy</Button></AAButtonGroup>);
    expect(within(screen.getByRole("group", { name: "Calendario" })).getAllByRole("button")).toHaveLength(2);
  });
  it("toggle exclusivo y múltiple con aria-pressed", () => {
    const fn = vi.fn();
    const { rerender } = wrap(<AAToggleButtonGroup ariaLabel="Vista" value="a" onChange={fn} options={[{ value: "a", label: "Lista" }, { value: "b", label: "Mapa" }]} />);
    expect(screen.getByRole("button", { name: "Lista" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Mapa" }));
    expect(fn).toHaveBeenCalledWith("b");
    rerender(<AAProvider><AAToggleButtonGroup ariaLabel="Formato" exclusive={false} value={["a"]} onChange={fn} options={[{ value: "a", label: "Negrita" }, { value: "b", label: "Cursiva" }]} /></AAProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Cursiva" }));
    expect(fn).toHaveBeenLastCalledWith(["a", "b"]);
  });
});

describe("AABackdrop y AAPopover", () => {
  it("backdrop anuncia el estado", () => {
    wrap(<AABackdrop open label="Publicando…" />);
    expect(screen.getByRole("status").textContent).toContain("Publicando…");
  });
  it("popover es un diálogo con título", () => {
    const anchor = document.createElement("button"); document.body.appendChild(anchor);
    wrap(<AAPopover open anchorEl={anchor} title="Tasa de conversión">Texto</AAPopover>);
    expect(screen.getByRole("dialog", { name: "Tasa de conversión" })).toBeTruthy();
    anchor.remove();
  });
});

describe("AATimeline", () => {
  it("lista ordenada con el actual", () => {
    wrap(<AATimeline ariaLabel="Historial" items={[{ key: 1, title: "Consulta" }, { key: 2, title: "Seña", current: true }]} />);
    const items = within(screen.getByRole("list", { name: "Historial" })).getAllByRole("listitem");
    expect(items[1].getAttribute("aria-current")).toBe("step");
  });
});

describe("AADonutChart y AAGauge", () => {
  it("dona con texto alternativo y porcentajes", () => {
    wrap(<AADonutChart ariaLabel="Canales" data={[{ label: "Web", value: 3 }, { label: "App", value: 1 }]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Canales. Web: 3 (75 %), App: 1 (25 %)");
  });
  it("gauge es un meter", () => {
    wrap(<AAGauge ariaLabel="Ocupación" value={72} label="ocupación" />);
    const m = screen.getByRole("meter", { name: "Ocupación" });
    expect(m.getAttribute("aria-valuenow")).toBe("72");
    expect(m.getAttribute("aria-valuetext")).toBe("72 ocupación");
  });
});

describe("Opciones nuevas", () => {
  it("stepper: los pasos hechos son botones", () => {
    const fn = vi.fn();
    wrap(<AAStepper variant="numbered" current={2} onStepClick={fn} steps={[{ label: "Datos" }, { label: "Fotos" }, { label: "Precios" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 1: Datos" }));
    expect(fn).toHaveBeenCalledWith(0);
    expect(screen.queryByRole("button", { name: /Precios/ })).toBeNull();
  });
  it("barra: buffer e indeterminada", () => {
    const { container } = wrap(<><AAProgressBar label="Video" value={30} buffer={60} /><AAProgressBar label="Cargando" indeterminate /></>);
    expect(container.querySelector("[data-buffer]").style.width || getComputedStyle(container.querySelector("[data-buffer]")).width).toBeTruthy();
    expect(screen.getByRole("progressbar", { name: "Cargando" }).getAttribute("aria-valuenow")).toBeNull();
  });
  it("tabs: contador y vertical", () => {
    wrap(<AATabs ariaLabel="Reservas" orientation="vertical" value="a" onChange={() => {}} items={[{ value: "a", label: "Todas", count: 24 }, { value: "b", label: "Pendientes", count: 3, countLabel: "3 pendientes" }]} />);
    expect(screen.getByRole("tablist").getAttribute("aria-orientation")).toBe("vertical");
    expect(screen.getByRole("tab", { name: /Pendientes.*3 pendientes/ })).toBeTruthy();
  });
  it("slider con marcas", () => {
    const { container } = wrap(<AASlider ariaLabel="Huéspedes" min={1} max={3} marks={[{ value: 1, label: "1" }, { value: 2, label: "2" }, { value: 3, label: "3" }]} defaultValue={2} />);
    expect(container.querySelectorAll(".MuiSlider-mark")).toHaveLength(3);
  });
});

// Tercera tanda (1.29.0): Data y MUI que faltaban.
import { AADateRangeShortcuts, dataRangePresets, AADataFreshness, AASideNav, AARangeBar, AACoachmark, AAMasonry, AATreeView, AATransferList, AAMenubar, AATimePicker, timeOptions, AAScatterChart } from "../index";

describe("Data: atajos, frescura, navegación, intervalo y dispersión", () => {
  const HOY = new Date(2026, 10, 26);
  it("presets relativos a hoy", () => {
    const p = dataRangePresets(HOY);
    expect(p.last7.start.getDate()).toBe(20);
    expect(p.lastMonth.start.getMonth()).toBe(9);
    expect(p.lastMonth.end.getDate()).toBe(31);
    expect(p.ytd.start.getMonth()).toBe(0);
  });
  it("el campo muestra el atajo y abre el panel", () => {
    const fn = vi.fn();
    wrap(<AADateRangeShortcuts value={dataRangePresets(HOY).last7} onChange={fn} today={HOY} />);
    const b = screen.getByRole("button", { name: /Período Últimos 7 días/ });
    fireEvent.click(b);
    fireEvent.click(screen.getByRole("button", { name: "Mes pasado" }));
    expect(screen.getByRole("button", { name: "Mes pasado" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Aplicar" }));
    expect(fn.mock.calls[0][0].start.getMonth()).toBe(9);
  });
  it("frescura: hoy, ayer y desactualizado", () => {
    const now = new Date(2026, 10, 26, 10, 0);
    const { rerender } = wrap(<AADataFreshness updatedAt={new Date(2026, 10, 26, 7, 40)} now={now} />);
    expect(screen.getByRole("status").textContent).toBe("Actualizado hoy 07:40");
    rerender(<AAProvider><AADataFreshness updatedAt={new Date(2026, 10, 23, 7, 40)} now={now} /></AAProvider>);
    expect(screen.getByRole("status").textContent).toMatch(/^Desactualizado 23 nov/);
  });
  it("side nav: activo, padre abierto y contraer", () => {
    const sel = vi.fn(); const col = vi.fn();
    wrap(<AASideNav value="perf" onSelect={sel} onCollapsedChange={col} sections={[{ title: "Áreas", items: [{ key: "com", label: "Comercial", children: [{ key: "perf", label: "Performance" }] }, { key: "prod", label: "Producto" }] }]} />);
    expect(screen.getByRole("button", { name: "Comercial" }).getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("button", { name: "Performance" }).getAttribute("aria-current")).toBe("page");
    fireEvent.click(screen.getByRole("button", { name: "Producto" }));
    expect(sel).toHaveBeenCalledWith("prod");
    fireEvent.click(screen.getByRole("button", { name: "Contraer menú" }));
    expect(col).toHaveBeenCalledWith(true);
  });
  it("range bar se lee entero", () => {
    wrap(<AARangeBar label="Tandil" value={2.8} low={2.1} high={3.4} reference={2.9} referenceLabel="promedio" max={6} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Tandil: 2,8, entre 2,1 y 3,4; promedio 2,9");
  });
  it("scatter: cada punto se lee", () => {
    wrap(<AAScatterChart ariaLabel="Precio y puntaje" xLabel="precio" yLabel="puntaje" points={[{ label: "Tandil", x: 90000, y: 4.6 }]} />);
    expect(screen.getByRole("listitem").getAttribute("aria-label")).toBe("Tandil: precio 90.000, puntaje 4,6");
  });
});

describe("MUI: coachmark, masonry, árbol, transferencia, menubar y hora", () => {
  it("coachmark: paso y botones", () => {
    const next = vi.fn();
    const a = document.createElement("button"); document.body.appendChild(a);
    wrap(<AACoachmark open anchorEl={a} title="Filtros" step={2} total={3} onNext={next} onBack={() => {}} onClose={() => {}}>Texto</AACoachmark>);
    expect(screen.getByRole("dialog", { name: "Filtros" })).toBeTruthy();
    expect(screen.getByText("2 de 3")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
    expect(next).toHaveBeenCalled();
    a.remove();
  });
  it("masonry envuelve cada hijo", () => {
    const { container } = wrap(<AAMasonry><div>a</div><div>b</div></AAMasonry>);
    expect(container.querySelectorAll("[data-masonry-item]")).toHaveLength(2);
  });
  it("árbol con teclado", () => {
    const sel = vi.fn();
    wrap(<AATreeView ariaLabel="Catálogo" onSelect={sel} items={[{ id: "a", label: "Ventas", children: [{ id: "b", label: "Reservas" }] }, { id: "c", label: "Soporte" }]} />);
    const a = screen.getByRole("treeitem", { name: /Ventas/ });
    expect(a.getAttribute("aria-expanded")).toBe("false");
    a.focus();
    fireEvent.keyDown(a, { key: "ArrowRight" });
    expect(screen.getByRole("treeitem", { name: /Ventas/ }).getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(screen.getByRole("treeitem", { name: /Ventas/ }), { key: "ArrowDown" });
    expect(document.activeElement.textContent).toBe("Reservas");
    fireEvent.keyDown(document.activeElement, { key: "Enter" });
    expect(sel).toHaveBeenCalledWith("b");
  });
  it("transfer list pasa los marcados", () => {
    const fn = vi.fn();
    wrap(<AATransferList options={[{ value: "a", label: "Localidad" }, { value: "b", label: "Precio" }]} value={[]} onChange={fn} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Localidad" }));
    fireEvent.click(screen.getByRole("button", { name: "Pasar los marcados a la derecha" }));
    expect(fn).toHaveBeenCalledWith(["a"]);
  });
  it("menubar abre con flecha abajo", () => {
    const fn = vi.fn();
    wrap(<AAMenubar ariaLabel="Reporte" menus={[{ key: "a", label: "Archivo", items: [{ label: "Duplicar", onClick: fn }] }, { key: "b", label: "Ver", items: [{ label: "Tabla" }] }]} />);
    const bar = screen.getByRole("menubar", { name: "Reporte" });
    const archivo = within(bar).getByRole("menuitem", { name: "Archivo" });
    fireEvent.keyDown(archivo, { key: "ArrowDown" });
    expect(archivo.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByRole("menuitem", { name: "Duplicar" }));
    expect(fn).toHaveBeenCalled();
  });
  it("time picker: opciones y elección", () => {
    expect(timeOptions("10:00", "11:00", 30)).toEqual(["10:00", "10:30", "11:00"]);
    const fn = vi.fn();
    wrap(<AATimePicker label="Check-in" value="10:00" onChange={fn} min="10:00" max="11:00" />);
    fireEvent.click(screen.getByRole("button", { name: /Check-in 10:00/ }));
    fireEvent.click(screen.getByRole("option", { name: "10:30" }));
    expect(fn).toHaveBeenCalledWith("10:30");
  });
});
