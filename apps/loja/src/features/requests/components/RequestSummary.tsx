import type { Participant, RequestData } from "@chama/domain";
import { ChatTextIcon, HashIcon } from "@phosphor-icons/react";
import { useId } from "react";
import { RequestContact } from "./RequestContact";
import { ReviewParticipants } from "./ReviewParticipants";

function RequestSummary({
	data,
	pair,
}: {
	data: RequestData;
	pair: Pick<Participant, "store" | "courier">;
}) {
	const id = useId();
	return (
		<div className="grid gap-4">
			<section
				aria-labelledby={id}
				className="grid gap-5 rounded-2xl bg-secondary/35 p-4 sm:p-5"
			>
				<div className="flex min-w-0 flex-wrap items-start justify-between gap-4">
					<div className="flex min-w-0 max-w-full items-center gap-3">
						<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-hover">
							<HashIcon size={22} aria-hidden="true" />
						</span>
						<div className="min-w-0">
							<h3
								id={id}
								className="themed:font-brand-heading themed:font-display text-xs font-medium text-muted-foreground"
							>
								Pedido
							</h3>
							<p className="mt-0.5 break-words font-display text-xl font-semibold leading-tight">
								{data.reference}
							</p>
						</div>
					</div>
					<RequestContact data={data} />
				</div>
				<div>
					<h4 className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
						<ChatTextIcon size={16} aria-hidden="true" />
						Mensagem para o entregador
					</h4>
					<p className="mt-2 whitespace-pre-wrap break-words text-base leading-relaxed">
						{data.message}
					</p>
				</div>
			</section>
			<ReviewParticipants pair={pair} />
		</div>
	);
}

export { RequestSummary };
