import { DocumentContent } from "./DocumentContent";
import { splitSections } from "./split-sections";
/** The page and both tables of contents share the same section identities. */
export function documentSections(markdown: string) {
	return splitSections(markdown).map(({ markdown: body, ...section }) => ({
		...section,
		content: <DocumentContent markdown={body} />,
	}));
}
