import { cn } from "@chama/ui/utils";
import { CaretDownIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMotionPreference } from "../../../shared/components/BrandMotion/useMotionPreference";
import { navigationIcon } from "../../../shared/components/navigation-icons";
import { AnimatedNavContent } from "./AnimatedNavContent";

export function NavDisclosure({
	id,
	label,
	icon,
	children,
	open,
	onToggle,
	onReveal,
	nested = false,
}: {
	id: string;
	label: string;
	icon: string;
	children: ReactNode;
	open: boolean;
	onToggle: () => void;
	onReveal: (id: string) => void;
	nested?: boolean;
}) {
	const reduced = useMotionPreference();
	const Icon = navigationIcon(icon);
	return (
		<>
			<button
				type="button"
				aria-expanded={open}
				aria-controls={id}
				onClick={onToggle}
				className={cn(
					"flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition-colors hover:bg-secondary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
					nested
						? "text-muted-foreground hover:text-foreground"
						: "text-foreground",
				)}
			>
				<span className="flex min-w-0 items-center gap-3">
					<Icon
						size={18}
						aria-hidden="true"
						className="shrink-0 text-editorial"
					/>
					<span>{label}</span>
				</span>
				<motion.span
					aria-hidden="true"
					animate={{ rotate: open ? 180 : 0 }}
					transition={{ duration: reduced ? 0 : 0.2 }}
				>
					<CaretDownIcon size={13} />
				</motion.span>
			</button>
			<AnimatedNavContent id={id} open={open} onReveal={onReveal}>
				{children}
			</AnimatedNavContent>
		</>
	);
}
