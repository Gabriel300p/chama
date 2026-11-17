import type { TextBlock } from "./types";
export function CodeBlock({
	block,
}: {
	block: Extract<TextBlock, { kind: "code" }>;
}) {
	return (
		<section
			className="document-code"
			aria-label={`Código ${block.language || "de exemplo"}`}
			// biome-ignore lint/a11y/noNoninteractiveTabindex: literal source code can overflow and needs keyboard scrolling.
			tabIndex={0}
		>
			<pre>
				<code>{block.lines.join("\n")}</code>
			</pre>
		</section>
	);
}
