import { Fragment } from "react";
import { matchRanges } from "./engine";

export function HighlightedText({
	text,
	query,
}: {
	text: string;
	query: string;
}) {
	let cursor = 0;
	const parts = matchRanges(text, query).map(({ start, end }) => {
		const before = text.slice(cursor, start);
		cursor = end;
		return (
			<Fragment key={start}>
				{before}
				<mark className="rounded-sm bg-editorial-surface px-0.5 font-semibold text-editorial-foreground">
					{text.slice(start, end)}
				</mark>
			</Fragment>
		);
	});
	return (
		<>
			{parts}
			{text.slice(cursor)}
		</>
	);
}
