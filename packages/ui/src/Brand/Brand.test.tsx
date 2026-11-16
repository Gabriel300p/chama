import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import symbol from "../../../../brand/final/logos/svg/chama-simbolo-colorido.svg";
import { Brand } from "./index";

afterEach(cleanup);
it("keeps the original default and compact signatures for existing apps", () => {
	const { container, rerender } = render(<Brand />);
	expect(container.querySelector("a")?.outerHTML).toBe(
		'<a class="brand" href="/" aria-label="Chama — início" translate="no">chama<span aria-hidden="true">.</span></a>',
	);
	rerender(<Brand compact />);
	expect(container.querySelector("a")?.textContent).toBe("c.");
	expect(container.querySelectorAll("img")).toHaveLength(0);
});
it("opts into the approved vectors and can return to the legacy presentation", () => {
	const { container, rerender } = render(<Brand variant="approved" />);
	expect(
		container.querySelector(".brand-on-light")?.getAttribute("src"),
	).toContain("chama-horizontal-colorido.svg");
	expect(
		container.querySelector(".brand-on-dark")?.getAttribute("src"),
	).toContain("chama-horizontal-reverso.svg");
	rerender(<Brand variant="approved" compact />);
	expect(container.querySelector(".brand-on-light")?.getAttribute("src")).toBe(
		symbol,
	);
	rerender(<Brand />);
	expect(container.querySelectorAll("img")).toHaveLength(0);
	expect(container.querySelector("a")?.textContent).toBe("chama.");
});
