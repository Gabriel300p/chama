import { Link } from "@tanstack/react-router";
import type { NavigationItem } from "../navigation";
export function NavSection({
	label,
	items,
	path,
	onNavigate,
}: {
	label: string;
	items: NavigationItem[];
	path: string;
	onNavigate: () => void;
}) {
	return (
		<details
			className="ml-3 border-l border-border pl-2"
			open={
				items.some((item) => item.path === path) ||
				(label === "Marca" && path === "/brand/movimento")
			}
		>
			<summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
				<span>{label}</span>
				<span aria-hidden="true">⌄</span>
			</summary>
			{items.map((item) => (
				<Link
					className="transition-colors duration-160 ease-action motion-reduce:transition-none"
					key={item.path}
					to={item.path}
					activeOptions={{ exact: true }}
					aria-current={path === item.path ? "page" : undefined}
					onClick={onNavigate}
				>
					{item.label}
				</Link>
			))}
		</details>
	);
}
