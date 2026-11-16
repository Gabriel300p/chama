import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DeviceMockup } from "./DeviceMockup";

afterEach(cleanup);

describe.each(["phone", "tablet"] as const)("%s scene", (device) => {
	it("replaces and restores the screen without replacing the approved scene", () => {
		const { container, rerender, getByAltText, queryByAltText } = render(
			<DeviceMockup device={device} />,
		);
		const scene = container.querySelector(".scene-base");
		const slot = container.querySelector("[data-screen-slot]");
		const originalArt = container.querySelector(".screen-art");
		expect(container.querySelector("[data-app-screen]")).toBeNull();

		rerender(
			<DeviceMockup
				device={device}
				screen={{ src: "/screen-one.png", alt: "Tela real de exemplo" }}
			/>,
		);
		expect(getByAltText("Tela real de exemplo").getAttribute("src")).toBe(
			"/screen-one.png",
		);
		rerender(
			<DeviceMockup
				device={device}
				screen={{ src: "/screen-two.png", alt: "Outra tela" }}
			/>,
		);
		expect(queryByAltText("Tela real de exemplo")).toBeNull();
		expect(getByAltText("Outra tela").getAttribute("src")).toBe(
			"/screen-two.png",
		);
		expect(container.querySelectorAll("[data-app-screen]")).toHaveLength(1);

		rerender(<DeviceMockup device={device} />);
		expect(container.querySelector("[data-app-screen]")).toBeNull();
		expect(container.querySelector(".scene-base")).toBe(scene);
		expect(container.querySelector("[data-screen-slot]")).toBe(slot);
		expect(container.querySelector(".screen-art")).toBe(originalArt);
	});
});
