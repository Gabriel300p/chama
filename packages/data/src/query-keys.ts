const contactKeys = {
	all: (runtime: string) => ["contacts", runtime] as const,
	list: (runtime: string, storeId?: string) =>
		[...contactKeys.all(runtime), "list", storeId ?? "all"] as const,
};
export { contactKeys };
