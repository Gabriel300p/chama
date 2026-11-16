import { cn } from "@chama/ui";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMotionPreference } from "../BrandMotion/useMotionPreference";
import { navigationIcon } from "../navigation-icons";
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
	const Icon = navigationIcon(path);
	return (
		<Link
			to={path}
			activeOptions={{ exact: true }}
			aria-current={active ? "page" : undefined}
			onClick={onNavigate}
			className={cn(
				"relative flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] leading-snug transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
				active
					? "font-semibold text-foreground"
					: "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
				home && "mb-3",
			)}
		>
			{active && (
				<motion.span
					aria-hidden="true"
					layoutId="central-navigation-active"
					className="pointer-events-none absolute inset-0 rounded-xl bg-secondary"
					transition={
						reduced
							? { duration: 0 }
							: { type: "spring", stiffness: 420, damping: 38 }
					}
				/>
			)}
			<Icon
				size={18}
				aria-hidden="true"
				className={cn("relative shrink-0", active && "text-brand-link")}
			/>
			<span className="relative min-w-0">{label}</span>
		</Link>
	);
}
