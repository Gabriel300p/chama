import { useMemo } from "react";
import { InlineContent } from "../InlineContent";
import { CodeBlock } from "./CodeBlock";
import { DocumentTable } from "./DocumentTable";
import { parseDocument } from "./parse";

function DocumentContent({ markdown }: { markdown: string }) {
	const blocks = useMemo(() => parseDocument(markdown), [markdown]);
	return (
		<div
			className={
				"document-content [&_h3]:text-size-xl [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mx-0 [&_h3]:mb-3.5 [&_>_:first-child]:mt-0 [&_ol]:list-decimal [&_ol]:pl-6 [&_:is(ul,_ol)]:mt-4 [&_:is(ul,_ol)]:mx-0 [&_:is(ul,_ol)]:mb-6 [&_.diagram-table]:my-6 [&_.diagram-table]:mx-0 [&_p]:mb-4"
			}
		>
			{blocks.map((block) => {
				if (block.kind === "code")
					return <CodeBlock key={block.id} block={block} />;
				if (block.kind === "table")
					return <DocumentTable key={block.id} block={block} />;
				if (block.kind === "heading")
					return (
						<h3
							className="themed:font-brand-heading themed:font-display"
							key={block.id}
						>
							{block.lines[0]}
						</h3>
					);
				if (block.kind === "paragraph")
					return (
						<p key={block.id}>
							<InlineContent text={block.lines[0]} />
						</p>
					);
				const List = block.ordered ? "ol" : "ul";
				return (
					<List key={block.id}>
						{block.items.map((item) => (
							<li key={item.id}>
								<InlineContent text={item.text} />
							</li>
						))}
					</List>
				);
			})}
		</div>
	);
}
export { DocumentContent };
