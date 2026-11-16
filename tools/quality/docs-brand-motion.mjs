// Executed against the managed, sandboxed browser with browser_run_code.
// Pass its page plus { origin, output, mode: 'motion' | 'light' | 'dark' }.
export async function checkBrandMotion(
	page,
	{ origin, output, mode = "motion" },
) {
	const browser = page.context().browser();
	const context = await browser.newContext({
		viewport: { width: 1440, height: 900 },
		reducedMotion: "no-preference",
	});
	const p = await context.newPage();
	const report = {
		origin,
		mode,
		observedAt: new Date().toISOString(),
		checks: [],
		errors: [],
		screenshots: [],
	};
	p.on("pageerror", (e) => report.errors.push(e.message));
	p.on("response", (r) => {
		if (r.status() >= 400) report.errors.push(`${r.status()} ${r.url()}`);
	});
	const assert = (condition, message) => {
		if (!condition) throw new Error(message);
	};
	const screenshot = async (name, locator) => {
		const path = `${output}/${mode}-${name}.png`;
		await (locator ?? p).screenshot({ path, fullPage: !locator });
		report.screenshots.push(path);
	};
	const check = (name, evidence) => report.checks.push({ name, evidence });
	const layers = () =>
		p.locator("[data-scene-layer]").evaluateAll((els) =>
			els.map((el) => {
				const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
				return {
					app: el.parentElement.dataset.scrollScene,
					part: el.dataset.sceneLayer,
					x: m.m41,
					y: m.m42,
					rotation: (Math.atan2(m.b, m.a) * 180) / Math.PI,
				};
			}),
		);
	const stage = (variant) => p.locator(`[data-motion-preview="${variant}"]`);
	const progress = (variant) =>
		stage(variant)
			.locator(".origin-left")
			.evaluate(
				(el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).a,
			);
	try {
		if (mode === "motion") {
			await p.goto(origin);
			await p.locator("[data-scroll-scene] img").last().waitFor();
			await p.waitForFunction(() =>
				[...document.querySelectorAll("[data-scroll-scene] img")].every(
					(i) => i.complete && i.naturalWidth,
				),
			);
			assert(
				(await p.locator("[data-scroll-scene]").count()) === 3,
				"three layered scenes",
			);
			assert(
				(await p
					.locator("[data-brand-opening]")
					.getAttribute("data-brand-opening")) === "playing-once",
				"first visit intro",
			);
			await p.waitForTimeout(3300);
			assert(
				(await p
					.locator(".docs-topbar [data-logo-animation] g")
					.first()
					.evaluate((e) => getComputedStyle(e).opacity)) === "1",
				"opening finishes on complete logo",
			);
			const before = await layers();
			await p.evaluate(() => window.scrollTo(0, 250));
			await p.waitForTimeout(120);
			const down = await layers();
			assert(
				down.every((v, i) => Math.abs(v.y - before[i].y) > 1),
				"all layers react to scroll",
			);
			assert(
				Math.abs(down[1].y - before[1].y) > Math.abs(down[0].y - before[0].y),
				"pieces have independent amplitudes",
			);
			await screenshot("home-scroll", p.locator(".app-cards"));
			await p.evaluate(() => window.scrollTo(0, 0));
			await p.waitForTimeout(120);
			const back = await layers();
			assert(
				back.every((v, i) => Math.abs(v.y - before[i].y) < 0.1),
				"reverse scroll restores transforms",
			);
			await p.setViewportSize({ width: 390, height: 844 });
			await p.waitForTimeout(120);
			const mobileBefore = await layers();
			await p.evaluate(() => window.scrollTo(0, 600));
			await p.waitForTimeout(120);
			const mobileAfter = await layers();
			assert(
				mobileAfter.some((v, i) => Math.abs(v.y - mobileBefore[i].y) > 0.5),
				"mobile scenes follow scroll",
			);
			await p.reload();
			assert(
				(await p
					.locator("[data-brand-opening]")
					.getAttribute("data-brand-opening")) === "static",
				"same tab reload does not replay intro",
			);
			await p.setViewportSize({ width: 1440, height: 900 });
			await p.goto(`${origin}/brand`);
			await p.locator('main a[href="/brand/expressao"]').click();
			await p
				.getByRole("link", { name: "Abrir a galeria de movimento" })
				.click();
			await p.locator('[data-motion-preview="intro"]').waitFor();
			assert(
				(await p.locator("[data-motion-preview]").count()) === 4,
				"four previews",
			);
			const intro = stage("intro");
			await intro
				.getByRole("button", { name: "Reiniciar: Intro de vídeo", exact: true })
				.click();
			await p.waitForTimeout(350);
			await screenshot("intro-start", intro);
			await intro
				.getByRole("button", { name: "Pausar: Intro de vídeo", exact: true })
				.click();
			const paused = await progress("intro");
			await p.waitForTimeout(250);
			assert(
				Math.abs((await progress("intro")) - paused) < 0.001,
				"pause freezes playback",
			);
			await intro
				.getByRole("button", {
					name: "Reproduzir: Intro de vídeo",
					exact: true,
				})
				.click();
			await p.waitForTimeout(850);
			await screenshot("intro-middle", intro);
			await p.waitForTimeout(2500);
			assert((await progress("intro")) > 0.99, "intro completes");
			await screenshot("intro-rest", intro);
			const loading = stage("loading");
			await loading
				.getByRole("button", { name: "Reiniciar: Loading · loop", exact: true })
				.click();
			await p.waitForTimeout(1800);
			assert(
				(await loading
					.getByRole("button", { name: "Pausar: Loading · loop", exact: true })
					.count()) === 1,
				"loading loops",
			);
			const a = await progress("loading");
			await p.waitForTimeout(200);
			assert(
				Math.abs((await progress("loading")) - a) > 0.03,
				"loading continues after first cycle",
			);
			await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
			await p.waitForTimeout(150);
			const offscreen = await progress("loading");
			await p.waitForTimeout(250);
			assert(
				Math.abs((await progress("loading")) - offscreen) < 0.001,
				"offscreen playback pauses",
			);
			const outro = stage("outro");
			await outro
				.getByRole("button", {
					name: "Reiniciar: Vinheta de encerramento",
					exact: true,
				})
				.click();
			await p.waitForTimeout(800);
			await screenshot("outro-middle", outro);
			await p.waitForTimeout(1500);
			await screenshot("outro-rest", outro);
			const social = stage("social");
			await social.getByRole("button", { name: "1:1", exact: true }).click();
			assert(
				(await social
					.getByRole("button", { name: "9:16", exact: true })
					.getAttribute("aria-pressed")) === "true",
				"portrait social variant",
			);
			await social
				.getByRole("button", { name: "Reiniciar: Redes sociais", exact: true })
				.click();
			await p.waitForTimeout(3200);
			await screenshot("social-portrait", social);
			await p.emulateMedia({ reducedMotion: "reduce" });
			await p.waitForTimeout(150);
			assert(
				(await p.getByRole("button", { name: /^Pausar:/ }).count()) === 0,
				"live preference change stops automatic playback",
			);
			await p.goto(origin);
			assert(
				(await p.locator("[data-static-scene]").count()) === 3 &&
					(await p.locator("[data-scroll-scene]").count()) === 0,
				"reduced motion uses originals",
			);
			await p.goto(`${origin}/brand/movimento`);
			await p.waitForTimeout(200);
			assert(
				(await p.getByRole("button", { name: /^Pausar:/ }).count()) === 0,
				"reduced gallery is static",
			);
			await stage("intro")
				.getByRole("button", {
					name: "Reproduzir: Intro de vídeo",
					exact: true,
				})
				.click();
			await p.waitForTimeout(450);
			const manual = await progress("intro");
			assert(
				manual > 0 && manual < 1,
				"reduced motion permits explicit playback",
			);
			await p.keyboard.press("Tab");
			assert(
				(await p.evaluate(() => document.activeElement?.tagName)) === "BUTTON",
				"keyboard reaches controls",
			);
			check("playback, session, scroll, reduced motion", {
				before,
				down,
				back,
				mobileBefore,
				mobileAfter,
				manual,
			});
			const fallback = await context.newPage();
			await fallback.route("**/*-base*.webp", (route) => route.abort());
			await fallback.goto(origin);
			await fallback.waitForTimeout(500);
			assert(
				(await fallback.locator("[data-static-scene]").count()) === 3,
				"failed layers fall back to originals",
			);
			await fallback.close();
			check("asset failure fallback", "three originals rendered");
			const blocked = await browser.newContext();
			await blocked.addInitScript(() => {
				Object.defineProperty(window, "sessionStorage", {
					get() {
						throw new DOMException("Blocked", "SecurityError");
					},
				});
			});
			const bp = await blocked.newPage();
			await bp.goto(origin);
			await bp.waitForTimeout(200);
			assert(
				(await bp.locator("main h1").count()) === 1,
				"storage denial does not break page",
			);
			await blocked.close();
			check("storage denial", "Central renders");
		} else {
			await context.addInitScript(
				(theme) => localStorage.setItem("chama-docs-theme", theme),
				mode,
			);
			for (const width of [320, 390, 768, 1024, 1440]) {
				await p.setViewportSize({ width, height: 900 });
				for (const route of ["/", "/brand/movimento"]) {
					await p.goto(`${origin}${route}`);
					await p.locator("main h1").waitFor();
					await p.evaluate(() => document.fonts.ready);
					await p.waitForFunction(() =>
						[...document.querySelectorAll("img")].every(
							(image) => image.complete && image.naturalWidth > 0,
						),
					);
					await p.evaluate(async () =>
						Promise.all(
							[...document.querySelectorAll("img")].map((image) =>
								image.decode(),
							),
						),
					);
					await p.waitForTimeout(350);
					assert(
						await p.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
						`no horizontal overflow ${width}${route}`,
					);
					await p.addScriptTag({ path: `${output}/axe.min.js` });
					const result = await p.evaluate(async () => {
						const r = await window.axe.run(document, {
							runOnly: {
								type: "tag",
								values: ["wcag2a", "wcag2aa", "wcag21aa"],
							},
						});
						return r.violations.map((v) => ({
							id: v.id,
							nodes: v.nodes.map((n) => n.target),
						}));
					});
					assert(
						result.length === 0,
						`accessibility ${width}${route}: ${JSON.stringify(result)}`,
					);
					const broken = await p
						.locator("img")
						.evaluateAll((imgs) =>
							imgs
								.filter((i) => i.complete && !i.naturalWidth)
								.map((i) => i.src),
						);
					assert(!broken.length, "no broken images");
					check(`${width}${route}`, {
						axeViolations: result.length,
						theme: await p.locator("html").getAttribute("data-chama-theme"),
					});
					if (width === 390 || width === 1440) {
						if (route === "/brand/movimento") {
							await p.emulateMedia({ reducedMotion: "reduce" });
							await p.waitForTimeout(100);
						}
						await screenshot(`${width}${route === "/" ? "-home" : "-gallery"}`);
						await p.emulateMedia({ reducedMotion: "no-preference" });
					}
				}
			}
		}
		assert(report.errors.length === 0, JSON.stringify(report.errors));
		report.passed = true;
	} catch (error) {
		report.passed = false;
		report.failure = String(error);
	} finally {
		await context.close();
	}
	return report;
}
