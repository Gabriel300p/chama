import { brandLandingUrl } from "../content/product-apps";
export function SidebarLanding({ onNavigate }: { onNavigate: () => void }) {
	return (
		<a
			href={brandLandingUrl()}
			target="_blank"
			rel="noreferrer"
			aria-label="Landing da marca (abre em nova aba)"
			onClick={onNavigate}
			className="block min-h-11 rounded-lg px-3 py-3 text-xs text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
		>
			Landing da marca
		</a>
	);
}
