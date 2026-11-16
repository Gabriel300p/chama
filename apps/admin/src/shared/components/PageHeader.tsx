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
	description: string;
	actions?: ReactNode;
	refresh: () => void;
	refreshing: boolean;
	updatedAt: number;
}) {
	return (
		<header className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
			<div>
				<h1 className="font-display text-[28px] font-[550] tracking-tight sm:text-[32px]">
					{title}
				</h1>
				<p className="mt-2 text-sm text-muted-foreground">{description}</p>
				{updatedAt > 0 && (
					<p className="mt-2 text-xs text-muted-foreground">
						Atualizado em {dateTime(updatedAt)}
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
