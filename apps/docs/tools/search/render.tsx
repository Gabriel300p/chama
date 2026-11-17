import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import {
	PageGroups,
	PageRegistry,
	PageSections,
} from "../../src/app/navigation/page-registry";
import { PageViews } from "../../src/app/navigation/page-views";
import { BacklogDetailPage } from "../../src/app/pages/BacklogDetailPage";
import { MotionPreferenceContext } from "../../src/app/providers/motion-preference/context";
import {
	BacklogRoutes,
	backlogHref,
} from "../../src/shared/content/backlog-routes";
import { SearchLocation } from "./router";

export const pages = [
	...PageRegistry.map((page) => ({
		...page,
		category:
			[
				PageGroups.find((g) => g.id === page.groupId)?.label,
				PageSections.find((s) => s.id === page.sectionId)?.label,
			]
				.filter(Boolean)
				.join(" / ") || "Central",
	})),
	...BacklogRoutes.map((route) => ({
		path: backlogHref(route.id),
		label: route.label,
		view: "BacklogDetailPage" as const,
		category: "Produto / Backlog",
	})),
];
export function renderPage(page: (typeof pages)[number]): Promise<string> {
	const View =
		page.view === "BacklogDetailPage"
			? BacklogDetailPage
			: PageViews[page.view];
	return new Promise((resolve, reject) => {
		const output = new PassThrough();
		let html = "";
		output.setEncoding("utf8");
		output.on("data", (chunk: string) => {
			html += chunk;
		});
		output.on("end", () => resolve(html));
		output.on("error", reject);
		const stream = renderToPipeableStream(
			<SearchLocation value={page.path}>
				<MotionPreferenceContext value={true}>
					<View />
				</MotionPreferenceContext>
			</SearchLocation>,
			{
				onAllReady() {
					stream.pipe(output);
				},
				onError(error) {
					reject(error);
					stream.abort();
				},
			},
		);
	});
}
