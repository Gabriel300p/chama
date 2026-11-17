import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SwipeToConfirm } from "./swipe-to-confirm";

afterEach(cleanup);
it("no modo trigger, teclado só abre a ação e nunca anuncia conclusão", async () => {
	const open = vi.fn(),
		done = vi.fn();
	const view = render(
		<SwipeToConfirm
			mode="trigger"
			label="Registrar retorno"
			onConfirm={open}
			onDone={done}
		/>,
	);
	fireEvent.keyDown(view.getByRole("slider"), { key: "Enter" });
	await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
	expect(done).not.toHaveBeenCalled();
	expect(
		view.container.querySelector(".stc-root")?.getAttribute("data-state"),
	).toBe("idle");
	expect(view.container.querySelector("output")?.textContent).toBe("");
});
it("preserva o contrato padrão: conclusão só depois de a ação assíncrona ser aceita", async () => {
	let accept = () => {};
	const action = new Promise<void>((resolve) => {
		accept = resolve;
	});
	const done = vi.fn();
	const view = render(
		<SwipeToConfirm label="Confirmar" onConfirm={() => action} onDone={done} />,
	);
	fireEvent.keyDown(view.getByRole("slider"), { key: "Enter" });
	expect(
		view.container.querySelector(".stc-root")?.getAttribute("data-state"),
	).toBe("loading");
	expect(done).not.toHaveBeenCalled();
	accept();
	await waitFor(() => expect(done).toHaveBeenCalledTimes(1));
	expect(
		view.container.querySelector(".stc-root")?.getAttribute("data-state"),
	).toBe("done");
});
