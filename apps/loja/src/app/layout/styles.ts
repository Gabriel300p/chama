const LayoutStyles = {
	header: "bg-[#161616]",
	inner:
		"mx-auto flex max-w-[1264px] flex-wrap items-center gap-x-7 px-5 pt-3 min-[700px]:min-h-[76px] min-[700px]:flex-nowrap min-[700px]:px-8 min-[700px]:pt-0",
	brand: "flex min-h-12 shrink-0 items-center",
	logo: "h-auto w-[132px] min-[700px]:w-36",
	nav: "order-3 flex min-h-14 w-full gap-7 min-[700px]:order-none min-[700px]:min-h-[76px] min-[700px]:w-auto",
	link: "flex min-h-12 items-center gap-2 border-b-2 border-transparent text-sm text-muted-foreground hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-foreground",
	account: "ml-auto flex items-center gap-3",
	avatar:
		"grid size-10 place-items-center rounded-xl bg-[#173b38] text-[#a7c4b5]",
	accountText: "hidden text-xs text-muted-foreground min-[1000px]:block",
	store: "block font-semibold text-foreground",
	main: "mx-auto w-full max-w-[1264px] px-4 pb-6 pt-8 md:px-8 md:pt-10",
	heading: "mb-7 space-y-2",
	title:
		"font-display text-[34px] font-[550] leading-tight tracking-[-0.04em] md:text-[38px]",
	subtitle: "max-w-[56ch] text-sm leading-relaxed text-muted-foreground",
	footer:
		"flex flex-wrap justify-between gap-3 pt-6 text-xs text-muted-foreground",
};
export { LayoutStyles };
