// Tests en Chrome real (npm run test:browser). Cubren lo que jsdom no
// reproduce: clics reales del mouse, foco con teclado, layout medido y
// animaciones. Cada caso viene de un bug o de un pedido de Gandalf.
import React, { useState } from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, cleanup, screen, waitFor } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { AAProvider, AAAuthModal, AAToast, AAChipGroup, AAPlanCard, AAStatCard, AAButton, AATooltip, AASlider, AAProgressBar } from "./index";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("en Chrome real", () => {
  // 1.26.1: el link "¿Olvidaste tu contraseña?" ocupaba el lugar del botón
  // Enviar de la vista siguiente y el clic real enviaba ese formulario.
  it("Auth Modal: pasar a Olvidé mi contraseña no muestra errores", async () => {
    const onForgotPassword = vi.fn(() => Promise.resolve());
    r(<AAAuthModal open breakpoint="desktop" onForgotPassword={onForgotPassword} />);
    // Con la máquina cargada, el Fade de entrada del Dialog y el timeout de
    // 1 s que vitest le pone al clic de Playwright hacían que el clic se
    // reintentara y el segundo cayera en el "Enviar" de la vista siguiente
    // (un falso positivo: una persona hace un solo clic). Se espera a que el
    // modal termine de entrar y se le da margen al clic.
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(getComputedStyle(dialog.closest(".MuiDialog-container") ?? dialog).opacity).toBe("1"), { timeout: 5000 });
    await userEvent.click(screen.getByRole("button", { name: "¿Olvidaste tu contraseña?" }), { timeout: 10000 });
    await screen.findByRole("button", { name: "Enviar" });
    expect(screen.queryByText("Ingresa tu email o teléfono.")).toBeNull();
    expect(onForgotPassword).not.toHaveBeenCalled();
  });

  // open controlado: al pasar a false sale con animación y después avisa.
  it("Toast: open={false} corre la salida y después llama a onClose", async () => {
    const onClose = vi.fn();
    const Demo = () => {
      const [open, setOpen] = useState(true);
      return (
        <>
          <AAButton onClick={() => setOpen(false)}>Cerrar aviso</AAButton>
          <AAToast open={open} onClose={onClose} title="Lorem ipsum" autoDismissMs={null}>Dolor sit amet</AAToast>
        </>
      );
    };
    r(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Cerrar aviso" }));
    expect(screen.getByText("Lorem ipsum")).toBeTruthy();
    expect(onClose).not.toHaveBeenCalled();
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1), { timeout: 2000 });
    expect(screen.queryByText("Lorem ipsum")).toBeNull();
  });

  // Selección única: un solo tab stop y flechas para elegir, como radios.
  it("Chip Group: flechas mueven el foco y la selección", async () => {
    const Demo = () => {
      const [v, setV] = useState("a");
      return <AAChipGroup aria-label="Lorem" value={v} onChange={setV} options={[{ value: "a", label: "Uno" }, { value: "b", label: "Dos" }, { value: "c", label: "Tres" }]} />;
    };
    r(<Demo />);
    await userEvent.tab();
    expect(document.activeElement.textContent).toContain("Uno");
    await userEvent.keyboard("{ArrowRight}");
    const dos = screen.getByRole("radio", { name: /Dos/ });
    expect(document.activeElement).toBe(dos);
    expect(dos.getAttribute("aria-checked")).toBe("true");
    expect(screen.getAllByRole("radio").filter((x) => x.tabIndex === 0)).toHaveLength(1);
  });

  // 1.26.1–1.26.2: en una fila estirada los botones quedan al mismo nivel,
  // con o sin destacado.
  it("Plan Card: en una fila estirada los botones se alinean", () => {
    const items = ["Lorem", "Ipsum", "Dolor", "Sit", "Amet"];
    r(
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 300px)", gap: 24 }}>
        {[5, 3, 1].map((n, i) => (
          <AAPlanCard key={n} featured={i === 1} variant={i === 2 ? "elevated" : "outline"} name="Lorem" items={items.slice(0, n)}
            action={<AAButton variant="contained" fullWidth>Plan {n}</AAButton>} sx={{ height: "100%" }} />
        ))}
      </div>,
    );
    const bottoms = screen.getAllByRole("button", { name: /^Plan/ }).map((b) => Math.round(b.getBoundingClientRect().bottom));
    expect(new Set(bottoms).size).toBe(1);
  });

  // 1.26.2: align="center" también centra en vertical cuando la card crece.
  it("Stat Card: align center centra en vertical", () => {
    r(<AAStatCard value="000" label="Lorem ipsum" align="center" sx={{ height: 300 }} />);
    const card = screen.getByText("000").parentElement;
    const box = card.getBoundingClientRect();
    const top = screen.getByText("000").getBoundingClientRect().top - box.top;
    const bottom = box.bottom - screen.getByText("Lorem ipsum").getBoundingClientRect().bottom;
    expect(Math.abs(top - bottom)).toBeLessThanOrEqual(1);
  });

  // 1.27.1: flecha del master Tooltip (1589:10228, Has Arrow=Yes):
  // 10 × 7 (7 × 10 a los lados), pegada por fuera del borde y sin taparlo.
  it.each([
    ["top", (t, a) => [a.top - t.bottom, a.width, a.height]],
    ["bottom", (t, a) => [t.top - a.bottom, a.width, a.height]],
    ["left", (t, a) => [a.left - t.right, a.height, a.width]],
    ["right", (t, a) => [t.left - a.right, a.height, a.width]],
  ])("Tooltip: flecha %s de 10 × 7 por fuera del borde", async (placement, measure) => {
    r(
      <div style={{ padding: 120 }}>
        <AATooltip title="Lorem ipsum" placement={placement} arrow open>
          <AAButton>Ancla</AAButton>
        </AATooltip>
      </div>
    );
    const tip = (await screen.findByRole("tooltip")).querySelector(".MuiTooltip-tooltip");
    const arrow = tip.querySelector(".MuiTooltip-arrow");
    // Espera a que termine la entrada (Grow escala de 0.75 a 1).
    await waitFor(() => {
      expect(tip.parentElement.dataset.popperPlacement).toBe(placement);
      const [gap, base, depth] = measure(tip.getBoundingClientRect(), arrow.getBoundingClientRect());
      expect(Math.abs(gap)).toBeLessThanOrEqual(0.5);
      expect(base).toBeCloseTo(10, 0);
      expect(depth).toBeCloseTo(7, 0);
    });
    expect(getComputedStyle(arrow, "::before").borderStyle).toBe("none");
  });
  // 1.27.1: el Slider es la Progress Bar arrastrable: riel y relleno con los
  // mismos colores que AAProgressBar en cada tono (antes el relleno usaba
  // brand-primary en vez de progress-primary).
  it.each(["brand", "success", "warning", "error"])("Slider %s: riel y relleno iguales a la Progress Bar", (tone) => {
    const { container } = r(
      <>
        <AASlider tone={tone} defaultValue={50} ariaLabel="Lorem" />
        <AAProgressBar tone={tone} value={50} label="Lorem" />
      </>
    );
    const bg = (el) => getComputedStyle(el).backgroundColor;
    const bar = container.querySelector('[role="progressbar"]');
    expect(bg(container.querySelector(".MuiSlider-rail"))).toBe(bg(bar));
    expect(bg(container.querySelector(".MuiSlider-track"))).toBe(bg(bar.firstElementChild));
  });

  it("Slider disabled: barra Disabled y manija sin sombra", () => {
    const { container } = r(
      <>
        <AASlider disabled defaultValue={50} ariaLabel="Lorem" />
        <AAProgressBar tone="disabled" value={50} label="Lorem" />
      </>
    );
    const bg = (el) => getComputedStyle(el).backgroundColor;
    const bar = container.querySelector('[role="progressbar"]');
    expect(bg(container.querySelector(".MuiSlider-rail"))).toBe(bg(bar));
    expect(bg(container.querySelector(".MuiSlider-track"))).toBe(bg(bar.firstElementChild));
    expect(getComputedStyle(container.querySelector(".MuiSlider-thumb")).boxShadow).toBe("none");
  });
});
