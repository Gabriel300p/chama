/** Build-only projection: links and locations without mounting the browser router. */

import type { ComponentType, ReactNode } from "react";
import { createContext, lazy, useContext } from "react";

export const SearchLocation = createContext("/");
export function useLocation<T>({
	select,
}: {
	select: (location: {
		pathname: string;
		hash: string;
		state: { __TSR_key: string };
	}) => T;
}): T {
	return select({
		pathname: useContext(SearchLocation),
		hash: "",
		state: { __TSR_key: "search-index" },
	});
}
export function Link({
	children,
	to,
	hash,
}: {
	children?: ReactNode;
	to?: string;
	hash?: string;
}) {
	return <a href={`${to ?? ""}${hash ? `#${hash}` : ""}`}>{children}</a>;
}
export function lazyRouteComponent(
	loader: () => Promise<Record<string, ComponentType>>,
	name: string,
) {
	return lazy(async () => ({ default: (await loader())[name] }));
}
