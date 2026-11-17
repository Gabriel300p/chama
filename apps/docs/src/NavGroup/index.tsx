import type { NavigationGroup } from "../navigation";
import { NavDisclosure } from "./NavDisclosure";
import { NavPageLink } from "./NavPageLink";
import { NavSection } from "./NavSection";

function NavGroup({
	group,
	path,
	onNavigate,
}: {
	group: NavigationGroup;
	path: string;
	onNavigate: () => void;
}) {
	return (
		<div className="docs-nav-group mb-3 shrink-0">
			<NavDisclosure id={`nav-${group.id}`} label={group.label} icon={group.id}>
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
						path={path}
						onNavigate={onNavigate}
					/>
				))}
			</NavDisclosure>
		</div>
	);
}
export { NavGroup };
