import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:4693";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/central-search/coverage";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const report = { origin, pages: [], entries: 0, passed: false };
try {
	const context = await browser.newContext({ reducedMotion: "reduce" });
	const page = await context.newPage();
	await page.goto(origin);
	const fetched = page.waitForResponse((response) =>
		/central-search-index-.*\.json$/.test(response.url()),
	);
	await page
		.getByRole("button", { name: "Pesquisar na Central", exact: true })
		.click();
	const index = await (await fetched).json();
	report.entries = index.length;
	const paths = [...new Set(index.map((entry) => entry.path))];
	for (const path of paths) {
		await page.goto(origin + path);
		await page.locator("main h1").waitFor();
		const records = index.filter((entry) => entry.path === path);
		const missing = await page
			.locator("main")
			.evaluate(
				(main, ids) =>
					ids.filter((id) => !main.querySelector(`#${CSS.escape(id)}`)),
				records.map((entry) => entry.sectionId).filter(Boolean),
			);
		assert.deepEqual(missing, [], `Invalid anchors on ${path}`);
		const title = (await page.locator("main h1").textContent())
			.replace(/\s+/g, " ")
			.trim();
		assert.equal(records[0].pageTitle, title);
		report.pages.push({
			path,
			anchors: records.filter((entry) => entry.sectionId).length,
		});
		if (report.pages.length % 15 === 0)
			console.log(`Validated ${report.pages.length}/${paths.length} pages`);
	}
	assert.equal(paths.length, 74);
	report.passed = true;
	await context.close();
} finally {
	await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
	await browser.close();
}
console.log(
	JSON.stringify({
		passed: report.passed,
		pages: report.pages.length,
		entries: report.entries,
	}),
);
