import type { NavigationSection } from "../../navigation/navigation";
import { NavDisclosure } from "./NavDisclosure";
import { NavPageLink } from "./NavPageLink";
export function NavSection({
	section,
	path,
	onNavigate,
	openIds,
	onToggle,
	onReveal,
}: {
	section: NavigationSection;
	path: string;
	onNavigate: () => void;
	openIds: ReadonlySet<string>;
	onToggle: (id: string) => void;
	onReveal: (id: string) => void;
}) {
	return (
		<div
			data-nav-section={section.label}
			className="ml-2 border-l border-border pl-2 pt-1"
		>
			<NavDisclosure
				id={`nav-section-${section.id}`}
				label={section.label}
				icon={section.id}
				open={openIds.has(`nav-section-${section.id}`)}
				onToggle={() => onToggle(`nav-section-${section.id}`)}
				onReveal={onReveal}
				nested
			>
				{section.items.map((item) => (
					<NavPageLink
						key={item.id}
						path={item.path}
						label={item.label}
						active={path === item.path}
						onNavigate={onNavigate}
					/>
				))}
			</NavDisclosure>
		</div>
	);
}
