export interface TextFragment {
	id: string;
	text: string;
}
export interface TableRow {
	id: string;
	cells: TextFragment[];
}
interface BlockBase {
	id: string;
	lines: string[];
}
export type TextBlock = BlockBase &
	(
		| { kind: "heading" }
		| { kind: "paragraph" }
		| { kind: "list"; ordered: boolean; items: TextFragment[] }
		| { kind: "table"; header: TableRow; rows: TableRow[] }
		| { kind: "code"; language: string }
	);
