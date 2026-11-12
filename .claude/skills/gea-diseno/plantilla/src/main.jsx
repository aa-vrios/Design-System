import React from "react";
import { createRoot } from "react-dom/client";
import { AAProvider } from "@alquiler-argentina/gea/Provider";
import Prototipo from "./Prototipo";

// ?modo=dark para revisar el modo oscuro sin rebuild.
const modo = new URLSearchParams(location.search).get("modo") === "dark" ? "dark" : "light";

createRoot(document.getElementById("root")).render(
  <AAProvider mode={modo} locale="es">
    <Prototipo />
  </AAProvider>
);
