import type { TextBlock } from "./types";
export function CodeBlock({
	block,
}: {
	block: Extract<TextBlock, { kind: "code" }>;
}) {
	return (
		<section
			className={
				"document-code [&_pre]:[font:13px/1.7_ui-monospace,SFMono-Regular,Menlo,monospace] [&_code]:[font:inherit] max-w-full overflow-x-auto rounded-xl bg-(--muted) border border-solid border-(--border) my-5 [&_pre]:m-0 [&_pre]:p-4.5 [&_pre]:w-max [&_pre]:min-w-full [&_pre]:text-(--foreground)"
			}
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
