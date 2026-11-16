const RequestStyles = {
	main: "mx-auto w-full max-w-[1264px] px-4 pb-6 pt-8 md:px-8 md:pt-10",
	heading: "mb-7 space-y-2",
	title:
		"font-display text-[34px] font-[550] leading-tight tracking-[-0.04em] md:text-[38px]",
	subtitle: "max-w-[56ch] text-sm leading-relaxed text-muted-foreground",
	columns:
		"grid items-start gap-6 min-[900px]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] min-[1100px]:gap-8",
	panel: "min-w-0 rounded-2xl bg-card p-5 md:rounded-[20px] md:p-7",
	form: "grid gap-6",
	summary: "flex items-center gap-3 py-2 text-sm",
	summaryText: "min-w-0 flex-1",
	secondary: "text-xs leading-relaxed text-muted-foreground",
	strong: "mt-1 block text-sm font-semibold text-foreground",
	editFields: "grid gap-4 pt-4 sm:grid-cols-2",
	recipient: "text-xs text-muted-foreground",
	submit: "w-full min-h-[52px] text-sm",
	success: "mb-6 flex gap-3 rounded-xl bg-[#193328] p-4 text-sm text-[#86d3a7]",
	error: "rounded-xl bg-[#3b2222] p-4 text-sm text-destructive",
	waitingHeader: "mb-5 flex items-center justify-between gap-3",
	waitingTitle: "font-display text-[23px] font-[550] tracking-tight",
	count:
		"rounded-lg bg-secondary px-2 py-0.5 text-xs tabular-nums text-muted-foreground",
	list: "grid gap-2 min-[900px]:max-h-[36rem] min-[900px]:overflow-y-auto min-[900px]:overscroll-contain",
	row: "w-full rounded-xl px-2 py-5 text-left transition-colors hover:bg-secondary focus-visible:bg-secondary",
	rowTop: "flex items-center justify-between gap-3 text-sm font-semibold",
	message: "mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground",
	metadata:
		"mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground",
	pending: "inline-flex items-center gap-1.5 text-[#f3cc79]",
	historyLink:
		"mt-4 flex min-h-12 items-center justify-between text-sm font-semibold text-[#f59460] hover:underline",
	footer:
		"flex flex-wrap justify-between gap-3 pt-6 text-xs text-muted-foreground",
	returnFields: "space-y-4",
	historyToolbar: "flex flex-col gap-3 p-5 md:flex-row md:p-6",
	historyRows: "grid gap-1",
	historyRow:
		"flex w-full flex-wrap items-center gap-4 px-5 py-5 text-left hover:bg-secondary md:px-6",
	historyCopy: "min-w-0 flex-1 basis-4/5 md:basis-0",
	historyMessage: "mt-1 truncate text-sm text-muted-foreground",
	historyTime: "ml-auto text-xs text-muted-foreground",
};
export { RequestStyles };
