import type { Contact } from "@chama/domain";
import { Button } from "@chama/ui/primitives";
import {
	BellRingingIcon,
	ChatTextIcon,
	CheckCircleIcon,
	PlusIcon,
} from "@phosphor-icons/react";
import { ReopenContact } from "../ReopenContact";
import { RequestContact } from "../RequestContact";
import { ReviewParticipants } from "../ReviewParticipants";
import { RequestActivity } from "./RequestActivity";

function RequestTracking({
	contact,
	create,
}: {
	contact: Contact;
	create: () => void;
}) {
	const attended = contact.status === "attended";
	const Icon = attended ? CheckCircleIcon : BellRingingIcon;
	return (
		<section aria-labelledby="tracking-title" className="grid gap-6">
			<div className="min-w-0 justify-self-start">
				<div className="flex min-w-0 flex-wrap items-center gap-1.5 min-[360px]:gap-2 sm:gap-3">
					<h2
						id="tracking-title"
						data-panel-heading
						tabIndex={-1}
						className="themed:font-brand-heading themed:font-display min-w-0 max-w-full break-words font-display text-xl font-medium leading-tight tracking-tight min-[360px]:text-2xl sm:text-3xl"
					>
						Pedido {contact.reference}
					</h2>
					<output
						className={
							contact.status === "dismissed"
								? "inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground"
								: attended
									? "inline-flex shrink-0 items-center gap-1 rounded-full bg-success/10 px-2 py-1.5 text-[10px] font-semibold text-success min-[360px]:gap-2 min-[360px]:px-3 min-[360px]:text-xs"
									: "inline-flex shrink-0 items-center gap-1 rounded-full bg-warning/10 px-2 py-1.5 text-[10px] font-semibold text-warning min-[360px]:gap-2 min-[360px]:px-3 min-[360px]:text-xs"
						}
					>
						<Icon size={16} aria-hidden="true" />
						{attended
							? "Retorno informado"
							: contact.status === "dismissed"
								? "Dispensado"
								: "Aguardando retorno"}
					</output>
				</div>
				<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
					{attended
						? `${contact.courier} informou que conversou com a Loja.`
						: contact.status === "dismissed"
							? `${contact.courier} informou que a Loja não precisava mais do retorno.`
							: `O retorno de ${contact.courier} ainda está pendente. Veja os registros abaixo.`}
				</p>
			</div>
			<div className="grid gap-3 rounded-2xl bg-secondary/35 p-5 sm:p-6">
				<div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
					<h3 className="themed:font-brand-heading themed:font-display flex items-center gap-2 text-xs font-semibold text-muted-foreground">
						<ChatTextIcon size={16} aria-hidden="true" />
						Sua mensagem
					</h3>
					<RequestContact data={contact} />
				</div>
				<p className="detail-message m-0 whitespace-pre-wrap break-words text-sm leading-relaxed sm:text-base">
					{contact.message}
				</p>
			</div>
			<ReviewParticipants pair={contact} />
			<RequestActivity events={contact.events} />
			<ReopenContact
				key={`${contact.operationSessionId}:${contact.id}`}
				contact={contact}
			/>
			<Button
				type="button"
				variant="secondary"
				className="min-h-12 w-full rounded-xl"
				onClick={create}
			>
				<PlusIcon size={18} aria-hidden="true" />
				Nova solicitação
			</Button>
		</section>
	);
}

export { RequestTracking };
