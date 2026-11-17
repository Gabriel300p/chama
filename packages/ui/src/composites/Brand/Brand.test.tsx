import symbol from "@chama/assets/logos/chama-simbolo-colorido.svg";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Brand } from "./Brand";

afterEach(cleanup);
it("keeps the original default and compact signatures for existing apps", () => {
	const { container, rerender } = render(<Brand />);
	const link = container.querySelector("a");
	expect(link?.getAttribute("href")).toBe("/");
	expect(link?.getAttribute("aria-label")).toBe("Chama — início");
	expect(link?.getAttribute("translate")).toBe("no");
	expect(link?.classList.contains("brand")).toBe(true);
	expect(link?.textContent).toBe("chama.");
	expect(link?.querySelector("span")?.getAttribute("aria-hidden")).toBe("true");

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

it("preserves the unlinked composition used by existing shells", () => {
	const { container } = render(<Brand linked={false} />);
	expect(container.querySelector("a")).toBeNull();
	expect(container.querySelector(".brand")?.tagName).toBe("SPAN");
	expect(container.querySelector(".brand")?.hasAttribute("href")).toBe(false);
});
