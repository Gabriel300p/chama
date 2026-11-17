import { RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { initializeApp } from "./app/initialize";
import { ContactRuntimeProvider } from "./app/providers/ContactRuntimeProvider";
import { router } from "./app/router";
import "./app/styles.css";
const dispose = initializeApp();
import.meta.hot?.dispose(dispose);
const container = document.getElementById("root");
if (!container) throw new Error("Elemento raiz ausente");
createRoot(container).render(
	<StrictMode>
		<ContactRuntimeProvider>
			<RouterProvider router={router} />
		</ContactRuntimeProvider>
	</StrictMode>,
);
