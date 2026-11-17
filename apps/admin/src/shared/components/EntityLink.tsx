import { cn } from "@chama/ui/cn";
import { Link, useSearch } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { entitySearch } from "../navigation";

function EntityLink({
	kind,
	id,
	name,
	compact = false,
	className,
	children,
}: {
	kind: "stores" | "couriers";
	id: string;
	name: string;
	compact?: boolean;
	className?: string;
	children?: ReactNode;
}) {
	const raw = useSearch({ strict: false });
	return (
		<Link
			to={kind === "stores" ? "/lojas" : "/entregadores"}
			search={entitySearch(raw, kind, id)}
			title={name}
			className={cn(
				"inline-flex min-h-11 items-center break-words font-medium text-foreground underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring",
				compact && "sm:min-h-8",
				className,
			)}
		>
			{children ?? name}
		</Link>
	);
}
export { EntityLink };
