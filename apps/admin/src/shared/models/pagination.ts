function paginateRows<T>(rows: T[], requestedPage: number, pageSize: number) {
	const page = Math.min(
		requestedPage,
		Math.max(1, Math.ceil(rows.length / pageSize)),
	);
	return {
		total: rows.length,
		page,
		rows: rows.slice((page - 1) * pageSize, page * pageSize),
	};
}
export { paginateRows };
