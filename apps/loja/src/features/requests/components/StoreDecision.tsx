import {
	useContactRuntime,
	useDismissContact,
	useFinalizeContact,
	useRefreshContacts,
	useReopenContact,
} from "@chama/data";
import {
	type Contact,
	ContactServiceError,
	canReopen,
	requiredDescriptionSchema,
	type StoreDecisionData,
	storeDecisionSchema,
} from "@chama/domain";
import { Button } from "@chama/ui/button";
import { Textarea } from "@chama/ui/textarea";
import { useToast } from "@chama/ui/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { useMinuteClock } from "../hooks/useMinuteClock";

type Decision = "finalize" | "reopen" | "dismiss";
function StoreDecision({
	contact: current,
	onBusy,
}: {
	contact: Contact;
	onBusy?: (busy: boolean) => void;
}) {
	useMinuteClock();
	const { service } = useContactRuntime();
	const finalize = useFinalizeContact(),
		reopen = useReopenContact(),
		dismiss = useDismissContact();
	const refresh = useRefreshContacts();
	const { showToast } = useToast();
	const [draft, setDraft] = useState<{
		contact: Contact;
		action: Decision;
	} | null>(null);
	const [message, setMessage] = useState("");
	const [blocked, setBlocked] = useState(false),
		[uncertain, setUncertain] = useState(false),
		[checking, setChecking] = useState(false);
	const operation = useRef<{
		id: string;
		action: Decision;
		comment: string;
	} | null>(null);
	const lock = useRef(false),
		id = useId();
	const contact = draft?.contact ?? current;
	const schema =
		draft?.action === "finalize"
			? storeDecisionSchema
			: requiredDescriptionSchema;
	const form = useForm<
		z.input<typeof storeDecisionSchema>,
		unknown,
		StoreDecisionData
	>({ resolver: zodResolver(schema), defaultValues: { comment: "" } });
	const busy =
		finalize.isPending || reopen.isPending || dismiss.isPending || checking;
	const now = service.now?.() ?? Date.now();
	function choose(action: Decision) {
		setDraft({ contact: current, action });
		setMessage("");
		setBlocked(false);
	}
	function accepted() {
		const action = operation.current?.action;
		setDraft(null);
		operation.current = null;
		form.reset();
		showToast({
			type: "info",
			title:
				action === "reopen"
					? "Solicitação reaberta"
					: action === "dismiss"
						? "Retorno dispensado"
						: "Solicitação finalizada",
			message: `Pedido ${contact.reference} atualizado para o entregador e o Admin.`,
		});
	}
	async function reconcile() {
		setChecking(true);
		onBusy?.(true);
		try {
			const latest = (await refresh()).find((c) => c.id === contact.id);
			if (
				latest?.operationSessionId === contact.operationSessionId &&
				latest.events.some((e) => e.operationId === operation.current?.id)
			) {
				accepted();
				return;
			}
			setUncertain(false);
			if (
				!latest ||
				latest.operationSessionId !== contact.operationSessionId ||
				latest.version !== contact.version
			) {
				setBlocked(true);
				setMessage(
					"A situação mudou. Sua descrição foi preservada. Volte e confira o histórico antes de decidir novamente.",
				);
			} else
				setMessage(
					"O estado foi consultado. A decisão não foi encontrada; você pode tentar salvar novamente.",
				);
		} catch {
			setMessage(
				"Ainda não foi possível consultar o estado. Sua descrição foi preservada.",
			);
			setUncertain(true);
		} finally {
			setChecking(false);
			onBusy?.(false);
		}
	}
	async function submit(data: StoreDecisionData) {
		if (!draft || lock.current || blocked || uncertain) return;
		operation.current ??= {
			id: crypto.randomUUID(),
			action: draft.action,
			comment: data.comment,
		};
		lock.current = true;
		onBusy?.(true);
		try {
			const op = operation.current;
			const mutation =
				op.action === "finalize"
					? finalize
					: op.action === "reopen"
						? reopen
						: dismiss;
			await mutation.mutateAsync({
				id: contact.id,
				data: {
					storeId: contact.storeId,
					comment: op.comment,
					expectedVersion: contact.version,
					sessionId: contact.operationSessionId,
					operationId: op.id,
				},
			});
			accepted();
		} catch (error) {
			setMessage(
				error instanceof Error ? error.message : "Não foi possível salvar.",
			);
			if (
				error instanceof ContactServiceError &&
				[
					"stale_contact",
					"session_changed",
					"operation_conflict",
					"reopen_expired",
				].includes(error.code)
			)
				setBlocked(true);
			else if (
				error instanceof ContactServiceError &&
				error.code === "unavailable"
			) {
				setUncertain(true);
				await reconcile();
			} else operation.current = null;
		} finally {
			lock.current = false;
			onBusy?.(false);
		}
	}
	if (!draft)
		return (
			<div className="my-4 grid gap-3">
				{current.status === "awaiting_store" && (
					<>
						<h3 className="font-display text-lg font-semibold">
							Deu tudo certo com o retorno?
						</h3>
						<p className="text-sm leading-relaxed text-muted-foreground">
							Finalize se não precisa de outro retorno. Sem sua decisão, esta
							solicitação será encerrada automaticamente em 24 horas após a
							confirmação do entregador.
						</p>
						<Button className="min-h-12" onClick={() => choose("finalize")}>
							Finalizar solicitação
						</Button>
						<Button
							variant="secondary"
							className="min-h-12"
							onClick={() => choose("reopen")}
						>
							Reabrir solicitação
						</Button>
					</>
				)}
				{current.status === "pending" && (
					<Button
						variant="secondary"
						className="min-h-12"
						onClick={() => choose("dismiss")}
					>
						Não preciso mais do retorno
					</Button>
				)}
				{current.status === "closed" &&
					(canReopen(current, now) ? (
						<Button
							variant="secondary"
							className="min-h-12"
							onClick={() => choose("reopen")}
						>
							Reabrir solicitação
						</Button>
					) : (
						<p className="text-xs leading-relaxed text-muted-foreground">
							O prazo de 24 horas para reabrir terminou. Para uma nova
							necessidade, solicite outro retorno.
						</p>
					))}
			</div>
		);
	const action = draft.action;
	return (
		<form
			className="my-5 grid gap-4 rounded-2xl bg-secondary/35 p-5"
			onSubmit={form.handleSubmit(submit)}
		>
			<h3 className="font-display text-lg font-semibold">
				{action === "finalize"
					? "Finalizar solicitação"
					: action === "reopen"
						? "Reabrir solicitação"
						: "Dispensar retorno"}
			</h3>
			<p className="text-sm leading-relaxed text-muted-foreground">
				{action === "finalize"
					? "Você confirma que não precisa de outro retorno sobre este assunto."
					: action === "reopen"
						? "A solicitação voltará à fila do entregador com sua descrição. O histórico será preservado."
						: "A solicitação sairá da fila do entregador sem registrar uma conversa. Explique o motivo."}
			</p>
			<label htmlFor={`${id}-comment`} className="text-sm font-semibold">
				Descrição {action === "finalize" ? "(opcional)" : "*"}
			</label>
			<Textarea
				id={`${id}-comment`}
				rows={3}
				maxLength={500}
				readOnly={busy || Boolean(operation.current)}
				aria-invalid={Boolean(form.formState.errors.comment)}
				aria-describedby={`${id}-help`}
				{...form.register("comment")}
			/>
			<p id={`${id}-help`} className="text-xs text-muted-foreground">
				{form.formState.errors.comment?.message ?? "Até 500 caracteres."}
			</p>
			{message && (
				<p role="alert" className="text-sm text-destructive">
					{message}
				</p>
			)}
			{uncertain && (
				<Button
					type="button"
					variant="secondary"
					disabled={busy}
					onClick={() => void reconcile()}
				>
					Consultar estado
				</Button>
			)}
			<div className="flex flex-wrap gap-3">
				<Button
					type="button"
					variant="secondary"
					disabled={busy}
					onClick={() => {
						setDraft(null);
						setBlocked(false);
						setUncertain(false);
						setMessage("");
						operation.current = null;
						form.reset();
					}}
				>
					Voltar
				</Button>
				<Button type="submit" disabled={busy || blocked || uncertain}>
					{busy
						? "Salvando…"
						: action === "finalize"
							? "Confirmar finalização"
							: action === "reopen"
								? "Confirmar reabertura"
								: "Dispensar retorno"}
				</Button>
			</div>
		</form>
	);
}
export { StoreDecision };
