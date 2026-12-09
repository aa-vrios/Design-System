import React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAOfferTable, AAPhotoStrip } from "./OfferTable";
import { AACommentForm } from "./CommentForm";
import { AAFilterBar } from "../Filters/FilterBar";
import {
  AAOfferCard, AAAnnouncementBar, AALoginPrompt, AANewsletterCard, AADestinationCard, AARegionCard, AAPromoCard, AAResultsToolbar, AAMapMarker, AASearchSummary, AALinkGrid, AAHero,
} from "./Discovery";
import { AADestinationsMenu, AASortControl, aaDestinationOptions } from "./DestinationsMenu";
import { AATestimonialSlider, AAArticleCard, AAStepSection } from "./Content";
import { AASocialLoginButton } from "../SocialLoginButton/SocialLoginButton";

afterEach(cleanup);
const wrap = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("Generales", () => {
  it("aviso con cierre", () => {
    const onClose = vi.fn();
    wrap(<AAAnnouncementBar onClose={onClose}>Descargá la app</AAAnnouncementBar>);
    fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(onClose).toHaveBeenCalled();
  });
  it("invitación a iniciar sesión con Facebook, Google y descartar", () => {
    const fb = vi.fn(), g = vi.fn(), no = vi.fn();
    wrap(<AALoginPrompt onFacebook={fb} onGoogle={g} onDismiss={no} />);
    expect(screen.getByRole("dialog", { name: "¡Iniciá sesión y disfrutá de beneficios!" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Ingresar con Facebook" }));
    fireEvent.click(screen.getByRole("button", { name: "Ingresar con Google" }));
    fireEvent.click(screen.getByRole("button", { name: "No quiero beneficios" }));
    expect([fb, g, no].every((f) => f.mock.calls.length === 1)).toBe(true);
  });
  it("Social Login Button con Facebook", () => {
    wrap(<AASocialLoginButton provider="facebook" />);
    expect(screen.getByRole("button", { name: "Continuar con Facebook" })).toBeTruthy();
  });
  it("newsletter valida el correo", () => {
    const onSubmit = vi.fn();
    wrap(<AANewsletterCard onSubmit={onSubmit} />);
    const input = screen.getByRole("textbox", { name: /Correo electrónico/ });
    fireEvent.change(input, { target: { value: "mal" } });
    fireEvent.click(screen.getByRole("button", { name: "Quiero ideas" }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText("Ingresá un correo válido")).toBeTruthy();
    fireEvent.change(input, { target: { value: "ana@mail.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Quiero ideas" }));
    expect(onSubmit).toHaveBeenCalledWith("ana@mail.com");
  });
  it("newsletter terminado anuncia el estado", () => {
    wrap(<AANewsletterCard status="done" />);
    expect(screen.getByRole("status").textContent).toMatch(/Listo/);
  });
});

describe("Home", () => {
  it("hero con h1", () => {
    wrap(<AAHero title="Encontrá tu próximo destino" />);
    expect(screen.getByRole("heading", { level: 1, name: "Encontrá tu próximo destino" })).toBeTruthy();
  });
  it("card de destino es un link con la cantidad", () => {
    wrap(<AADestinationCard name="Bariloche" count={124} href="/bariloche" />);
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("/bariloche");
    expect(link.textContent).toMatch(/124 alojamientos/);
  });
  it("región con sus ciudades", () => {
    wrap(<AARegionCard title="Patagonia" links={[{ label: "Bariloche", href: "#" }, { label: "Ushuaia", href: "#" }]} />);
    expect(screen.getByRole("region", { name: "Patagonia" })).toBeTruthy();
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });
  it("promo con acción", () => {
    const onClick = vi.fn();
    wrap(<AAPromoCard title="Quiero viajar" action={{ label: "Reservar online", onClick }} />);
    fireEvent.click(screen.getByRole("button", { name: "Reservar online" }));
    expect(onClick).toHaveBeenCalled();
  });
  it("menú de destinos: panel con links y lista con acordeones", () => {
    const regions = [{ title: "Patagonia", links: [{ label: "Bariloche", href: "#" }] }];
    wrap(<AADestinationsMenu regions={regions} />);
    expect(screen.getByRole("link", { name: "Bariloche" })).toBeTruthy();
    cleanup();
    wrap(<AADestinationsMenu variant="list" regions={regions} />);
    const btn = screen.getByRole("button", { name: "Patagonia" });
    expect(screen.queryByRole("link")).toBeNull();
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "Bariloche" })).toBeTruthy();
  });
});

describe("Búsqueda", () => {
  it("barra de resultados", () => {
    const f = vi.fn(), s = vi.fn(), m = vi.fn();
    wrap(<AAResultsToolbar onFilter={f} onSort={s} onMap={m} filterCount={2} />);
    expect(screen.getByRole("toolbar")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Filtrar (2)" }));
    fireEvent.click(screen.getByRole("button", { name: "Ordenar" }));
    fireEvent.click(screen.getByRole("button", { name: "Mapa" }));
    expect([f, s, m].every((x) => x.mock.calls.length === 1)).toBe(true);
  });
  it("orden: menú con radios", () => {
    const onChange = vi.fn();
    wrap(<AASortControl options={[{ value: "a", label: "Recomendados" }, { value: "b", label: "Menor precio" }]} value="a" onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Recomendados" }));
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Menor precio" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });
  it("marcadores del mapa", () => {
    wrap(<><AAMapMarker label="$80.000" selected ariaLabel="Casa, $80.000" /><AAMapMarker type="cluster" count={7} /></>);
    expect(screen.getByRole("button", { name: "Casa, $80.000" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "7 alojamientos" })).toBeTruthy();
  });
  it("buscador resumido", () => {
    wrap(<AASearchSummary destination="Mar del Plata" details="2 personas" onClick={() => {}} />);
    expect(screen.getByRole("button", { name: "Editar búsqueda: Mar del Plata, 2 personas" })).toBeTruthy();
  });
  it("grilla de links", () => {
    wrap(<AALinkGrid title="Cercanas" links={[{ label: "Tandil", href: "/t" }]} />);
    expect(screen.getByRole("navigation", { name: "Cercanas" })).toBeTruthy();
  });
});

describe("Contenidos", () => {
  it("testimonios navegan con flechas y puntos", () => {
    wrap(<AATestimonialSlider title="Anfitriones" items={[{ name: "Laura", quote: "Uno" }, { name: "Martín", quote: "Dos" }]} />);
    expect(screen.getByText("Uno")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
    expect(screen.getByText("Dos")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Ir al testimonio 1" }));
    expect(screen.getByText("Uno")).toBeTruthy();
  });
  it("card de artículo con link y etiquetas", () => {
    wrap(<AAArticleCard title="Patagonia" href="/p" tags={["Destinos"]} />);
    expect(screen.getByRole("link", { name: "Patagonia" }).getAttribute("href")).toBe("/p");
    expect(screen.getByRole("article")).toBeTruthy();
  });
  it("fila de paso", () => {
    wrap(<AAStepSection step={1} title="Buscá">Texto</AAStepSection>);
    expect(screen.getByText("Paso 1")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Buscá" })).toBeTruthy();
  });
});

describe("Blog", () => {
  it("card overlay, meta y prosa", async () => {
    const { AAArticleMeta, AAProse } = await import("./Content");
    wrap(<><AAArticleCard variant="overlay" title="Bariloche" href="/b" tags={["Tips"]} meta="hace 1 semana" /><AAArticleMeta date="2 nov" author="Martín" /><AAProse><h2>Título</h2><p>Texto</p></AAProse></>);
    expect(screen.getByRole("link", { name: "Bariloche" }).getAttribute("href")).toBe("/b");
    expect(screen.getByText("Martín")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Título" })).toBeTruthy();
  });
});

describe("AAOfferCard", () => {
  it("descuento, precio anterior anunciado y link", () => {
    wrap(<AAOfferCard name="Quaramar" location="Mar del Plata" price="$48.000" previousPrice="$60.000" discount="20 % OFF" href="/o" />);
    expect(screen.getByRole("article", { name: "Quaramar" })).toBeTruthy();
    expect(screen.getByText("20 % OFF")).toBeTruthy();
    expect(screen.getByText("$60.000", { exact: false }).closest("s")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Ver oferta" }).getAttribute("href")).toBe("/o");
  });
});

describe("aaDestinationOptions", () => {
  it("aplana regiones y grupos con su región", () => {
    const o = aaDestinationOptions([{ title: "Centro", links: [{ label: "Córdoba" }], groups: [{ title: "Norte", links: [{ label: "Salta" }] }] }]);
    expect(o).toEqual([{ label: "Córdoba", region: "Centro" }, { label: "Salta", region: "Norte" }]);
  });
});


describe("AAOfferTable", () => {
  const rows = [{ id: 1, location: "Villa Gesell", nights: 3, checkIn: "vie. 20/11", checkOut: "lun. 23/11", guests: 4, price: "$200.000", photos: [{ src: "a.jpg" }], photoCount: 5 }];
  it("desktop: tabla con encabezados y acción con nombre", () => {
    const onAction = vi.fn();
    wrap(<AAOfferTable breakpoint="desktop" rows={rows} onAction={onAction} />);
    expect(screen.getByRole("table", { name: "Ofertas imperdibles" })).toBeTruthy();
    expect(screen.getByRole("columnheader", { name: "Noches" })).toBeTruthy();
    expect(screen.getByRole("rowheader", { name: "Villa Gesell" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /¡Lo quiero! — Villa Gesell/ }));
    expect(onAction).toHaveBeenCalledWith(rows[0]);
  });
  it("mobile: lista de ofertas", () => {
    wrap(<AAOfferTable breakpoint="mobile" rows={rows} />);
    expect(screen.getByRole("list", { name: "Ofertas imperdibles" })).toBeTruthy();
    expect(screen.getByText("3 noches · 4 personas")).toBeTruthy();
  });
  it("en inglés el nombre de la acción no mezcla idiomas", () => {
    render(<AAProvider locale="en"><AAOfferTable breakpoint="desktop" rows={rows} /></AAProvider>);
    expect(screen.getByRole("button", { name: "I want it! — Villa Gesell, vie. 20/11 to lun. 23/11" })).toBeTruthy();
  });
  it("mobile: las fechas se leen 'al', no 'flecha'", () => {
    const { container } = wrap(<AAOfferTable breakpoint="mobile" rows={rows} />);
    const arrow = [...container.querySelectorAll("span")].find((n) => n.textContent === "→");
    expect(arrow.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("al")).toBeTruthy();
  });
  it("sin filas no deja una lista vacía", () => {
    wrap(<AAOfferTable breakpoint="mobile" rows={[]} />);
    expect(screen.queryByRole("list")).toBeNull();
    expect(screen.getByText("No hay ofertas con estos filtros.")).toBeTruthy();
  });
  it("la tira anuncia las fotos que faltan", () => {
    wrap(<AAPhotoStrip photos={[{ src: "a" }, { src: "b" }]} total={9} />);
    expect(screen.getByText("y 7 fotos más")).toBeTruthy();
  });
});

describe("AAFilterBar", () => {
  it("es un buscador que filtra al enviar", () => {
    const onApply = vi.fn();
    wrap(<AAFilterBar breakpoint="desktop" onApply={onApply}><input aria-label="Provincia" /></AAFilterBar>);
    expect(screen.getByRole("search", { name: "Filtros" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Filtrar" }));
    expect(onApply).toHaveBeenCalled();
  });
  it("mobile: el orden del teclado es el visual (Filtrar y después Borrar filtros)", () => {
    wrap(<AAFilterBar breakpoint="mobile" onClear={() => {}}><input aria-label="Provincia" /></AAFilterBar>);
    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Filtrar", "Borrar filtros"]);
  });
  it("desktop: Borrar filtros antes de Filtrar", () => {
    wrap(<AAFilterBar breakpoint="desktop" onClear={() => {}}><input aria-label="Provincia" /></AAFilterBar>);
    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Borrar filtros", "Filtrar"]);
  });
});

describe("AACommentForm", () => {
  it("valida y envía", () => {
    const onSubmit = vi.fn();
    wrap(<AACommentForm onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole("button", { name: "Publicar comentario" }));
    expect(screen.getAllByText("Completá este campo.").length).toBe(3);
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText(/Comentario/), { target: { value: "Muy bueno" } });
    fireEvent.change(screen.getByLabelText(/Nombre/), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText(/Correo/), { target: { value: "ana@" } });
    fireEvent.click(screen.getByRole("button", { name: "Publicar comentario" }));
    expect(screen.getByText(/Ingresá un correo válido/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/Correo/), { target: { value: "ana@mail.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Publicar comentario" }));
    expect(onSubmit).toHaveBeenCalledWith({ comment: "Muy bueno", name: "Ana", email: "ana@mail.com" });
  });
  it("el error de envío se anuncia (role=alert) y loading marca aria-busy", () => {
    const { rerender, container } = wrap(<AACommentForm status="loading" />);
    expect(container.querySelector("form").getAttribute("aria-busy")).toBe("true");
    rerender(<AAProvider><AACommentForm status="error" /></AAProvider>);
    expect(screen.getByRole("alert").textContent).toMatch(/No pudimos enviar/);
    expect(container.querySelector("form").hasAttribute("aria-busy")).toBe(false);
  });
  it("muestra el éxito", () => {
    wrap(<AACommentForm status="done" />);
    expect(screen.getByRole("status").textContent).toMatch(/Gracias/);
  });
});
