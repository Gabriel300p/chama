import { cn } from "@chama/ui/utils";
import { HouseIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMotionPreference } from "../../../shared/components/BrandMotion/useMotionPreference";
export function NavPageLink({
	path,
	label,
	active,
	onNavigate,
	home = false,
}: {
	path: string;
	label: string;
	active: boolean;
	onNavigate: () => void;
	home?: boolean;
}) {
	const reduced = useMotionPreference();
	return (
		<Link
			to={path}
			activeOptions={{ exact: true }}
			aria-current={active ? "page" : undefined}
			onClick={onNavigate}
			className={cn(
				"relative flex min-h-11 shrink-0 items-center rounded-xl py-2.5 text-[13px] leading-snug transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
				active
					? "font-semibold text-editorial"
					: "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
				home ? "mb-3 gap-3 px-3" : "pl-10 pr-3",
			)}
		>
			{active && (
				<motion.span
					aria-hidden="true"
					layoutId="central-navigation-active"
					className="pointer-events-none absolute inset-0 rounded-xl bg-editorial-soft"
					transition={
						reduced
							? { duration: 0 }
							: { type: "spring", stiffness: 420, damping: 38 }
					}
				/>
			)}
			{home && (
				<HouseIcon size={18} aria-hidden="true" className="relative shrink-0" />
			)}
			<span className="relative min-w-0">{label}</span>
		</Link>
	);
}
