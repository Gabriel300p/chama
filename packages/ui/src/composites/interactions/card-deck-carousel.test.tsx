import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CardDeckCarousel from "./card-deck-carousel";

afterEach(() => {
	cleanup();
	vi.useRealTimers();
});
it("navigates across the wrap boundary and keeps only the visible window in a large controlled deck", () => {
	vi.useFakeTimers();
	const change = vi.fn();
	const slides = Array.from({ length: 2000 }, (_, i) => ({
		id: `C${i}`,
		title: `Conversa ${i}`,
	}));
	const content = (slide: { title?: string }) => <span>{slide.title}</span>;
	const { container, rerender } = render(
		<CardDeckCarousel
			slides={slides}
			activeIndex={0}
			autoplay={0}
			renderSlide={content}
			onChange={change}
			ariaLabel="Conversas"
		/>,
	);
	fireEvent.keyDown(screen.getByRole("region", { name: "Conversas" }), {
		key: "ArrowLeft",
	});
	act(() => vi.advanceTimersByTime(100));
	expect(change).toHaveBeenLastCalledWith(1999);
	rerender(
		<CardDeckCarousel
			slides={slides}
			activeIndex={1999}
			autoplay={0}
			renderSlide={content}
			onChange={change}
			ariaLabel="Conversas"
		/>,
	);
	expect(container.querySelector("[data-top='1']")?.textContent).toContain(
		"Conversa 1999",
	);
	expect(container.querySelectorAll(".cd-card")).toHaveLength(4);
	fireEvent.keyDown(screen.getByRole("region", { name: "Conversas" }), {
		key: "ArrowRight",
	});
	act(() => vi.advanceTimersByTime(100));
	expect(change).toHaveBeenLastCalledWith(0);
});
it("does not steal arrow keys from interactive card contents or navigate a disabled deck", () => {
	vi.useFakeTimers();
	const change = vi.fn();
	const slides = [{ id: "A" }, { id: "B" }];
	render(
		<CardDeckCarousel
			slides={slides}
			autoplay={0}
			renderSlide={() => <button type="button">Ação</button>}
			onChange={change}
			ariaLabel="Conversas"
		/>,
	);
	fireEvent.keyDown(screen.getAllByRole("button", { name: "Ação" })[0], {
		key: "ArrowRight",
	});
	act(() => vi.advanceTimersByTime(100));
	expect(change).not.toHaveBeenCalled();
	cleanup();
	render(
		<CardDeckCarousel
			slides={slides}
			disabled
			autoplay={0}
			renderSlide={() => null}
			onChange={change}
			ariaLabel="Conversas"
		/>,
	);
	fireEvent.keyDown(screen.getByRole("region", { name: "Conversas" }), {
		key: "ArrowRight",
	});
	act(() => vi.advanceTimersByTime(100));
	expect(change).not.toHaveBeenCalled();
});
