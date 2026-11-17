import { cn } from "@chama/ui/cn";
import { Button } from "@chama/ui/primitives";
import { ArrowClockwiseIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { dateTime } from "../format";

function PageHeader({
	title,
	description,
	actions,
	refresh,
	refreshing,
	updatedAt,
}: {
	title: string;
	description?: string;
	actions?: ReactNode;
	refresh: () => void;
	refreshing: boolean;
	updatedAt: number;
}) {
	return (
		<header
			className={cn(
				"mb-8 flex justify-between gap-5",
				actions ? "flex-col xl:flex-row xl:items-end" : "items-start",
			)}
		>
			<div className="min-w-0">
				<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display font-display text-[28px] font-[650] tracking-tight sm:text-[32px]">
					{title}
				</h1>
				{description && (
					<p className="mt-2 text-sm text-muted-foreground">{description}</p>
				)}
				{updatedAt > 0 && (
					<p className="mt-3 text-sm text-muted-foreground">
						Atualizado em{" "}
						<time
							dateTime={new Date(updatedAt).toISOString()}
							className="font-semibold tabular-nums text-foreground"
						>
							{dateTime(updatedAt)}
						</time>
					</p>
				)}
			</div>
			<div className="flex flex-wrap items-center gap-3">
				{actions}
				<Button
					variant="outline"
					size="icon"
					className="min-h-12 min-w-12 border-border/70"
					disabled={refreshing}
					onClick={refresh}
					aria-label="Atualizar contatos"
				>
					<ArrowClockwiseIcon
						className={
							refreshing ? "animate-spin motion-reduce:animate-none" : ""
						}
					/>
				</Button>
			</div>
		</header>
	);
}
export { PageHeader };
