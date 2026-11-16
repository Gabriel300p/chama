import { CaretDownIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useMotionPreference } from "../BrandMotion/useMotionPreference";
import { Navigation } from "../navigation";
import { navigationIcon } from "../navigation-icons";
import { AnimatedNavContent } from "./AnimatedNavContent";
import { NavPageLink } from "./NavPageLink";
import { NavSection } from "./NavSection";
import { useNavExpansion } from "./useNavExpansion";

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
	const [open, toggle] = useNavExpansion(
		path,
		group === activeGroup ||
			group === "Produto" ||
			group === "Experiência de uso",
	);
	const reduced = useMotionPreference();
	const Icon = navigationIcon(group);
	const id = `nav-${group.replaceAll(" ", "-")}`;
	const items = Navigation.filter((item) => item.group === group);
	const sections = [
		...new Set(items.flatMap((item) => (item.section ? [item.section] : []))),
	];
	return (
		<div className="docs-nav-group shrink-0">
			<button
				type="button"
				className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold text-foreground transition-colors hover:bg-secondary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
				aria-expanded={open}
				aria-controls={id}
				onClick={toggle}
			>
				<span className="flex min-w-0 items-center gap-3">
					<Icon
						size={18}
						aria-hidden="true"
						className="shrink-0 text-muted-foreground"
					/>
					<span>{group}</span>
				</span>
				<motion.span
					aria-hidden="true"
					animate={{ rotate: open ? 180 : 0 }}
					transition={{ duration: reduced ? 0 : 0.2 }}
				>
					<CaretDownIcon size={13} />
				</motion.span>
			</button>
			<AnimatedNavContent id={id} open={open}>
				{items
					.filter((item) => !item.section)
					.map((item) => (
						<NavPageLink
							key={item.path}
							path={item.path}
							label={item.label}
							active={path === item.path}
							onNavigate={onNavigate}
						/>
					))}
				{sections.map((section) => (
					<NavSection
						key={section}
						label={section}
						items={items.filter((item) => item.section === section)}
						path={path}
						onNavigate={onNavigate}
					/>
				))}
			</AnimatedNavContent>
		</div>
	);
}
export { NavGroup };
