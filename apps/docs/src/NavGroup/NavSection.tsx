import { CaretDownIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useMotionPreference } from "../BrandMotion/useMotionPreference";
import type { NavigationItem } from "../navigation";
import { navigationIcon } from "../navigation-icons";
import { AnimatedNavContent } from "./AnimatedNavContent";
import { NavPageLink } from "./NavPageLink";
import { useNavExpansion } from "./useNavExpansion";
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
	const [open, toggle] = useNavExpansion(
		path,
		items.some((item) => item.path === path) ||
			(label === "Marca" && path === "/brand/movimento"),
	);
	const reduced = useMotionPreference();
	const Icon = navigationIcon(label);
	const id = `nav-section-${label.replaceAll(" ", "-")}`;
	return (
		<div
			data-nav-section={label}
			className="ml-2 border-l border-border pl-2 pt-1"
		>
			<button
				type="button"
				aria-expanded={open}
				aria-controls={id}
				onClick={toggle}
				className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
			>
				<Icon size={18} aria-hidden="true" className="shrink-0" />
				<span className="min-w-0 flex-1">{label}</span>
				<motion.span
					aria-hidden="true"
					animate={{ rotate: open ? 180 : 0 }}
					transition={{ duration: reduced ? 0 : 0.2 }}
				>
					<CaretDownIcon size={13} />
				</motion.span>
			</button>
			<AnimatedNavContent id={id} open={open}>
				{items.map((item) => (
					<NavPageLink
						key={item.path}
						path={item.path}
						label={item.label}
						active={path === item.path}
						onNavigate={onNavigate}
					/>
				))}
			</AnimatedNavContent>
		</div>
	);
}
