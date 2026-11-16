interface CsvColumn<T> {
	id: string;
	label: string;
	value: (row: T) => string;
}
function csvCell(value: string) {
	// Spreadsheet programs can evaluate text, even when it is quoted in CSV.
	const trimmed = value.trimStart();
	let start = 0;
	while (start < trimmed.length && trimmed.charCodeAt(start) <= 32) start += 1;
	const first = trimmed[start];
	const safe = first && "=+@-".includes(first) ? `'${value}` : value;
	return `"${safe.replaceAll('"', '""')}"`;
}
function serializeCsv<T>(rows: T[], columns: CsvColumn<T>[]) {
	return `\uFEFF${[
		columns.map((column) => column.label),
		...rows.map((row) => columns.map((column) => column.value(row))),
	]
		.map((cells) => cells.map(csvCell).join(";"))
		.join("\r\n")}\r\n`;
}
function downloadCsv(content: string, filename: string) {
	const url = URL.createObjectURL(
		new Blob([content], { type: "text/csv;charset=utf-8" }),
	);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	// Keep the object URL alive until the browser has started the download.
	window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export { serializeCsv, downloadCsv };
export type { CsvColumn };
