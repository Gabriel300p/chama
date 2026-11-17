import storeArt from "@chama/assets/illustrations/apps/motion/loja-base.webp";
import operationArt from "@chama/assets/illustrations/apps/motion/operacao-base.webp";
import { cn } from "@chama/ui/cn";

function DashboardEmptyState({
	title,
	description,
	illustration = "operation",
	className,
}: {
	title: string;
	description: string;
	illustration?: "operation" | "store";
	className?: string;
}) {
	const art = { operation: operationArt, store: storeArt };
	return (
		<div
			className={cn(
				"flex min-h-56 flex-col items-center justify-center px-2 py-6 text-center",
				className,
			)}
		>
			<img
				src={art[illustration]}
				alt=""
				width={104}
				height={104}
				className="mb-4 size-24 object-contain"
			/>
			<p className="text-sm font-medium text-foreground">{title}</p>
			<p className="mt-2 max-w-60 text-xs leading-relaxed text-muted-foreground">
				{description}
			</p>
		</div>
	);
}
export { DashboardEmptyState };
