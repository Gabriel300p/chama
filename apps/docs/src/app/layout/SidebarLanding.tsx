import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { brandLandingUrl } from "../../shared/content/product-apps";
export function SidebarLanding({ onNavigate }: { onNavigate: () => void }) {
	return (
		<a
			href={brandLandingUrl()}
			target="_blank"
			rel="noreferrer"
			aria-label="Landing da marca (abre em nova aba)"
			onClick={onNavigate}
			className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-3 text-xs font-medium text-brand-link underline underline-offset-4 transition-colors hover:bg-secondary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
		>
			<span>Landing da marca</span>
			<ArrowUpRightIcon size={16} aria-hidden="true" className="shrink-0" />
		</a>
	);
}
