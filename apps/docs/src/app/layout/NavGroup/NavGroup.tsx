import type { NavigationGroup } from "../../navigation/navigation";
import { NavDisclosure } from "./NavDisclosure";
import { NavPageLink } from "./NavPageLink";
import { NavSection } from "./NavSection";

function NavGroup({
	group,
	path,
	onNavigate,
	openIds,
	onToggle,
	onReveal,
}: {
	group: NavigationGroup;
	path: string;
	onNavigate: () => void;
	openIds: ReadonlySet<string>;
	onToggle: (id: string) => void;
	onReveal: (id: string) => void;
}) {
	return (
		<div className="docs-nav-group mb-3 shrink-0">
			<NavDisclosure
				id={`nav-${group.id}`}
				label={group.label}
				icon={group.id}
				open={openIds.has(`nav-${group.id}`)}
				onToggle={() => onToggle(`nav-${group.id}`)}
				onReveal={onReveal}
			>
				{group.items.map((item) => (
					<NavPageLink
						key={item.id}
						path={item.path}
						label={item.label}
						active={path === item.path}
						onNavigate={onNavigate}
					/>
				))}
				{group.sections.map((section) => (
					<NavSection
						key={section.id}
						section={section}
						openIds={openIds}
						onToggle={onToggle}
						onReveal={onReveal}
						path={path}
						onNavigate={onNavigate}
					/>
				))}
			</NavDisclosure>
		</div>
	);
}
export { NavGroup };
