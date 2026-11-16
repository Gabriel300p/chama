import { StrictMode } from "react";
import { preload } from "react-dom";
import { createRoot } from "react-dom/client";
import displayFont from "../../../brand/final/fonts/bricolage.woff2?url";
import { App } from "./App";
import "./styles.css";

preload(displayFont, {
	as: "font",
	type: "font/woff2",
	crossOrigin: "anonymous",
});

const container = document.getElementById("root");
if (!container) throw new Error("Elemento raiz ausente");

createRoot(container).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
