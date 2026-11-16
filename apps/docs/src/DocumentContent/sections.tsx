import { DocumentContent } from ".";

/** Chapter headings provide the same anchors for the page and its table of contents. */
export function documentSections(markdown: string) {
	return markdown
		.split(/^## /m)
		.slice(1)
		.map((part) => {
			const newline = part.indexOf("\n");
			const title = part.slice(0, newline);
			return {
				id: title
					.normalize("NFD")
					.replace(/[\u0300-\u036f]/g, "")
					.toLowerCase()
					.replace(/[^a-z0-9]+/g, "-")
					.replace(/-$/, ""),
				title,
				content: <DocumentContent markdown={part.slice(newline + 1)} />,
			};
		});
}
