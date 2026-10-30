import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { FavoriteBorderOutlined, Favorite, HomeOutlined, Home } from "@mui/icons-material";
import { AAProvider } from "./AAProvider";
import { AAStateIcon } from "./StateIcon";
import { AAIconButton } from "../components/IconButton/IconButton";
import { AATabs } from "../components/Tab/Tab";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("Íconos Outlined → Filled", () => {
  it("AAStateIcon renderiza las dos versiones para que el CSS elija", () => {
    const { container } = r(<button><AAStateIcon icon={HomeOutlined} activeIcon={Home} /></button>);
    expect(container.querySelector(".aa-icon-rest svg")).toBeTruthy();
    expect(container.querySelector(".aa-icon-active svg")).toBeTruthy();
  });
  it("AAIconButton usa el ícono activo al presionar y como toggle seleccionado", () => {
    const { container, rerender } = r(<AAIconButton icon={FavoriteBorderOutlined} activeIcon={Favorite} aria-label="Favorito" />);
    const before = container.querySelector("svg").getAttribute("data-testid");
    fireEvent.mouseDown(screen.getByRole("button", { name: "Favorito" }));
    expect(container.querySelector("svg").getAttribute("data-testid")).not.toBe(before);
    rerender(<AAProvider><AAIconButton icon={FavoriteBorderOutlined} activeIcon={Favorite} selected aria-label="Favorito" /></AAProvider>);
    expect(screen.getByRole("button", { name: "Favorito" }).getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector("svg").getAttribute("data-testid")).toBe("FavoriteIcon");
  });
  it("AATabs muestra el ícono Filled en la pestaña seleccionada", () => {
    const { container } = r(<AATabs value="a" onChange={() => {}} items={[{ value: "a", label: "A", icon: HomeOutlined, activeIcon: Home }, { value: "b", label: "B", icon: HomeOutlined, activeIcon: Home }]} />);
    const ids = [...container.querySelectorAll("svg")].map((s) => s.getAttribute("data-testid"));
    expect(ids).toEqual(["HomeIcon", "HomeOutlinedIcon"]);
  });
});
