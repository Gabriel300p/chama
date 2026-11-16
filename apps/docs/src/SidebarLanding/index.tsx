import { ArrowUpRightIcon, FlameIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useMotionPreference } from "../BrandMotion/useMotionPreference";
import { brandLandingUrl } from "../content/product-apps";
export function SidebarLanding({ onNavigate }: { onNavigate: () => void }) {
	const reduced = useMotionPreference();
	return (
		<motion.a
			href={brandLandingUrl()}
			target="_blank"
			rel="noreferrer"
			aria-label="Landing da marca (abre em nova aba)"
			onClick={onNavigate}
			whileHover={reduced ? undefined : { y: -1 }}
			whileTap={reduced ? undefined : { scale: 0.99 }}
			transition={{ duration: 0.2 }}
			className="mb-6 flex min-h-20 items-center gap-3 rounded-2xl border border-primary/25 bg-primary/10 p-3 text-brand-link transition-colors hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
		>
			<FlameIcon size={23} aria-hidden="true" className="shrink-0" />
			<span className="min-w-0 flex-1">
				<span className="block text-[13px] font-semibold">
					Landing da marca
				</span>
				<span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
					A identidade em contexto
				</span>
			</span>
			<ArrowUpRightIcon size={18} aria-hidden="true" className="shrink-0" />
		</motion.a>
	);
}
