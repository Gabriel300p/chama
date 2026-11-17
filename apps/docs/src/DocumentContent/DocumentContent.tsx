import { useMemo } from "react";
import { InlineContent } from "../InlineContent";
import { CodeBlock } from "./CodeBlock";
import { DocumentTable } from "./DocumentTable";
import { parseDocument } from "./parse";

function DocumentContent({ markdown }: { markdown: string }) {
	const blocks = useMemo(() => parseDocument(markdown), [markdown]);
	return (
		<div className="document-content">
			{blocks.map((block) => {
				if (block.kind === "code")
					return <CodeBlock key={block.id} block={block} />;
				if (block.kind === "table")
					return <DocumentTable key={block.id} block={block} />;
				if (block.kind === "heading")
					return <h3 key={block.id}>{block.lines[0]}</h3>;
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
