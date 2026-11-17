import type { Participant, RequestData } from "@chama/domain";
import { Button } from "@chama/ui/primitives";
import { ArrowLeftIcon, ClipboardTextIcon } from "@phosphor-icons/react";
import { RequestAction } from "./RequestAction";
import { RequestSummary } from "./RequestSummary";

function RequestReview({
	data,
	pair,
	pending,
	error,
	edit,
	confirm,
}: {
	data: RequestData;
	pair: Participant;
	pending: boolean;
	error?: string;
	edit: () => void;
	confirm: () => void;
}) {
	return (
		<section
			aria-labelledby="review-title"
			aria-describedby="review-description"
			className="grid gap-5"
		>
			<div className="flex items-start gap-3">
				<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-hover">
					<ClipboardTextIcon size={22} aria-hidden="true" />
				</span>
				<div className="min-w-0">
					<h2
						id="review-title"
						data-panel-heading
						tabIndex={-1}
						className="themed:font-brand-heading themed:font-display font-display text-2xl font-medium leading-tight tracking-tight"
					>
						Tudo certo para chamar?
					</h2>
					<p
						id="review-description"
						className="mt-2 text-sm leading-relaxed text-muted-foreground"
					>
						{pair.courier} só recebe o aviso depois da sua confirmação.
					</p>
				</div>
			</div>
			<RequestSummary data={data} pair={pair} />
			{error && (
				<p
					role="alert"
					className="rounded-xl bg-destructive/10 p-4 text-sm leading-relaxed text-destructive"
				>
					{error} Seus dados foram mantidos. Tente novamente ou edite a
					solicitação.
				</p>
			)}
			<div className="grid items-center gap-3 sm:grid-cols-[auto_minmax(0,1fr)]">
				<Button
					type="button"
					variant="ghost"
					className="min-h-12"
					disabled={pending}
					onClick={edit}
				>
					<ArrowLeftIcon size={16} aria-hidden="true" />
					Editar dados
				</Button>
				<RequestAction
					type="button"
					state={pending ? "sending" : "confirm"}
					onClick={confirm}
				/>
			</div>
			<p aria-live="polite" className="sr-only">
				{pending ? `Enviando solicitação para ${pair.courier}.` : ""}
			</p>
		</section>
	);
}

export { RequestReview };
