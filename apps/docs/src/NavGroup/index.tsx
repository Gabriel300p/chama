import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { brandLandingUrl } from "../content/presentation";
import { Navigation } from "../navigation";

function NavGroup({
	group,
	path,
	activeGroup,
	onNavigate,
}: {
	group: string;
	path: string;
	activeGroup: string;
	onNavigate: () => void;
}) {
	const [open, setOpen] = useState(
		group === activeGroup || group === "Produto",
	);
	return (
		<div className="docs-nav-group">
			<button
				type="button"
				className="docs-nav-group-toggle transition-colors duration-160 ease-action motion-reduce:transition-none"
				aria-expanded={open}
				aria-controls={`nav-${group}`}
				onClick={() => setOpen(!open)}
			>
				<span>{group}</span>
				<span aria-hidden="true">{open ? "−" : "+"}</span>
			</button>
			<div id={`nav-${group}`} hidden={!open}>
				{Navigation.filter((item) => item.group === group).map((item) => (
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
				{group === "Marca" && (
					<a
						className="docs-nav-brand transition-colors duration-160 ease-action motion-reduce:transition-none"
						href={brandLandingUrl()}
						target="_blank"
						rel="noreferrer"
						aria-label="Landing da marca (abre em nova aba)"
						onClick={onNavigate}
					>
						<span>Landing da marca</span>
						<span aria-hidden="true">↗</span>
					</a>
				)}
			</div>
		</div>
	);
}
export { NavGroup };
