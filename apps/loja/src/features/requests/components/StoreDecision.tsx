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
import { SwipeToConfirm } from "@chama/ui";
import { Button } from "@chama/ui/button";
import { Modal } from "@chama/ui/modal";
import { Textarea } from "@chama/ui/textarea";
import { useToast } from "@chama/ui/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	ArrowCounterClockwiseIcon,
	MinusCircleIcon,
} from "@phosphor-icons/react";
import { type ReactNode, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { useMinuteClock } from "../hooks/useMinuteClock";

type Decision = "finalize" | "reopen" | "dismiss";
const descriptionLimit = 500;

function StoreDecision({
	contact: current,
	onBusy,
	heading,
	children,
}: {
	contact: Contact;
	onBusy?: (busy: boolean) => void;
	heading?: ReactNode;
	children?: ReactNode;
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
		!draft || draft.action === "finalize"
			? storeDecisionSchema
			: requiredDescriptionSchema;
	const form = useForm<
		z.input<typeof storeDecisionSchema>,
		unknown,
		StoreDecisionData
	>({ resolver: zodResolver(schema), defaultValues: { comment: "" } });
	const commentLength = (form.watch("comment") ?? "").length;
	const busy =
		finalize.isPending || reopen.isPending || dismiss.isPending || checking;
	const now = service.now?.() ?? Date.now();
	function choose(action: Decision) {
		if (busy || uncertain || operation.current) return;
		form.reset();
		setDraft({ contact: current, action });
		setMessage("");
		setBlocked(false);
	}
	function accepted() {
		setUncertain(false);
		setBlocked(false);
		setMessage("");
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
				return true;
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
		if (lock.current || blocked || uncertain) return false;
		const decision = draft ?? { contact: current, action: "finalize" as const };
		setDraft(decision);
		operation.current ??= {
			id: crypto.randomUUID(),
			action: decision.action,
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
				id: decision.contact.id,
				data: {
					storeId: decision.contact.storeId,
					comment: op.comment,
					expectedVersion: decision.contact.version,
					sessionId: decision.contact.operationSessionId,
					operationId: op.id,
				},
			});
			accepted();
			return true;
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
				return (await reconcile()) === true;
			} else operation.current = null;
			return false;
		} finally {
			lock.current = false;
			onBusy?.(false);
		}
	}

	function cancel() {
		if (busy) return;
		setDraft(null);
		setBlocked(false);
		setUncertain(false);
		setMessage("");
		operation.current = null;
		form.reset();
	}
	const modalAction =
		draft?.action === "reopen" || draft?.action === "dismiss"
			? draft.action
			: null;
	const dismissButton =
		current.status === "pending" ? (
			<Button
				type="button"
				variant="secondary"
				className="ml-auto"
				disabled={busy || uncertain || Boolean(operation.current)}
				onClick={() => choose("dismiss")}
			>
				<MinusCircleIcon size={18} aria-hidden="true" />
				Não preciso mais do retorno
			</Button>
		) : null;
	const reopenButton = (
		<Button
			type="button"
			variant="secondary"
			className={
				current.status === "awaiting_store" || draft?.action === "finalize"
					? "min-h-16 gap-1.5 self-start rounded-2xl px-2 leading-tight whitespace-normal themed:rounded-2xl @3xs:max-w-30 @sm:max-w-none @sm:gap-2 @sm:px-5"
					: "ml-auto"
			}
			disabled={busy || uncertain || Boolean(operation.current)}
			onClick={() => choose("reopen")}
			aria-label="Reabrir solicitação"
			title="Reabrir solicitação"
		>
			<ArrowCounterClockwiseIcon aria-hidden="true" />
			<span className="min-w-min">Reabrir solicitação</span>
		</Button>
	);
	const headerAction =
		current.status === "closed" &&
		draft?.action !== "finalize" &&
		canReopen(current, now)
			? reopenButton
			: dismissButton;
	const description = (action: Decision) => (
		<div className="grid gap-2">
			<div className="flex items-baseline justify-between gap-2">
				<label htmlFor={`${id}-comment`} className="text-sm font-semibold">
					{action === "finalize" ? (
						<>
							Descrição da finalização{" "}
							<span className="font-normal text-muted-foreground">
								(opcional)
							</span>
						</>
					) : action === "reopen" ? (
						"O que ainda precisa resolver?"
					) : (
						"Descrição *"
					)}
				</label>
				<span
					aria-hidden="true"
					className="text-xs tabular-nums text-muted-foreground"
				>
					{commentLength}/{descriptionLimit}
				</span>
			</div>
			<Textarea
				id={`${id}-comment`}
				rows={action === "finalize" ? 2 : 3}
				className={action === "finalize" ? "min-h-20" : undefined}
				maxLength={descriptionLimit}
				placeholder={
					action === "finalize"
						? "Registre o que ficou combinado."
						: action === "reopen"
							? "Ex.: Preciso confirmar por onde o entregador deve entrar."
							: "Ex.: Já falei com o cliente e não preciso mais do retorno."
				}
				readOnly={busy || Boolean(operation.current)}
				aria-invalid={Boolean(form.formState.errors.comment)}
				aria-required={action !== "finalize"}
				aria-describedby={`${id}-help`}
				{...form.register("comment", {
					onChange: () => {
						if (action === "finalize" && !draft)
							setDraft({ contact: current, action });
					},
				})}
			/>
			<p
				id={`${id}-help`}
				className={
					form.formState.errors.comment ? "text-xs text-destructive" : "sr-only"
				}
			>
				{form.formState.errors.comment?.message ??
					`Até ${descriptionLimit} caracteres.`}
			</p>
		</div>
	);
	const feedback = (
		<>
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
			{draft?.action === "finalize" &&
				(blocked || uncertain || operation.current) &&
				!busy && (
					<Button type="button" variant="ghost" onClick={cancel}>
						Voltar e conferir situação
					</Button>
				)}
		</>
	);
	return (
		<>
			{heading && (
				<div className="flex flex-wrap items-center justify-between gap-3">
					{heading}
					{headerAction}
				</div>
			)}
			{children}
			{!heading && dismissButton}
			{(current.status === "awaiting_store" ||
				draft?.action === "finalize") && (
				<div className="@container grid gap-3">
					{!modalAction && description("finalize")}
					{!modalAction && feedback}
					<div className="grid items-start gap-2 @3xs:grid-cols-[minmax(0,1fr)_auto] @sm:gap-3">
						<SwipeToConfirm
							className="min-w-0 [&_.stc-track]:rounded-2xl [&_.stc-fill]:rounded-2xl [&_.stc-knob]:rounded-xl [&_.stc-knob]:bg-card [&_.stc-knob]:shadow-[0_4px_12px_#0004,inset_0_1px_#ffffff1a] [&_.stc-track]:shadow-[inset_0_1px_#ffffff0d] [&_.stc-label]:pr-2 [&_.stc-label]:pl-16 [&_.stc-label]:text-center [&_.stc-label]:text-sm @sm:[&_.stc-label]:text-base [&_.stc-track[data-armed]_.stc-label]:pl-16 [&_.stc-track[data-dragging]_.stc-knob]:bg-(--brand-teal)"
							label="Deslize para finalizar"
							doneLabel="Solicitação finalizada"
							errorLabel="Confira a descrição e tente novamente."
							color="var(--secondary)"
							threshold={0.9}
							disabled={busy || blocked || uncertain || Boolean(modalAction)}
							ariaLabel={`Finalizar solicitação do pedido ${current.reference}. Deslize até o fim, toque duas vezes ou pressione Enter.`}
							onConfirm={async () => {
								if (!(await form.trigger()))
									throw new Error("Confira a descrição.");
								if (
									!(await submit(storeDecisionSchema.parse(form.getValues())))
								)
									throw new Error(
										"Confira a situação antes de tentar novamente.",
									);
							}}
						/>
						{reopenButton}
					</div>
					{current.storeReviewDeadlineAt && (
						<p className="text-xs leading-relaxed text-muted-foreground">
							Encerramento automático em{" "}
							{new Date(current.storeReviewDeadlineAt).toLocaleString("pt-BR", {
								timeZone: "America/Sao_Paulo",
								dateStyle: "short",
								timeStyle: "short",
							})}{" "}
							· horário de Brasília.
						</p>
					)}
				</div>
			)}
			{current.status === "closed" &&
				draft?.action !== "finalize" &&
				(canReopen(current, now) ? (
					!heading && reopenButton
				) : (
					<p className="text-xs leading-relaxed text-muted-foreground">
						O prazo de 24 horas para reabrir terminou. Para uma nova
						necessidade, solicite outro retorno.
					</p>
				))}
			<Modal
				open={Boolean(modalAction)}
				onOpenChange={(open) => {
					if (!open) cancel();
				}}
				closeBlocked={busy}
				title={
					modalAction === "reopen" ? "Reabrir solicitação" : "Dispensar retorno"
				}
				description={
					modalAction === "reopen"
						? `O pedido ${contact.reference} volta à fila do entregador.`
						: `Pedido ${contact.reference} sairá da fila do entregador sem registrar uma conversa. Conte por que não precisa mais do retorno.`
				}
			>
				{modalAction && (
					<form
						className="grid gap-5"
						onSubmit={form.handleSubmit(async (data) => {
							await submit(data);
						})}
					>
						{description(modalAction)}
						{feedback}
						<div className="flex flex-wrap justify-end gap-3">
							<Button
								type="button"
								variant="ghost"
								disabled={busy}
								onClick={cancel}
							>
								Voltar
							</Button>
							<Button type="submit" disabled={busy || blocked || uncertain}>
								{modalAction === "reopen" ? (
									<ArrowCounterClockwiseIcon aria-hidden="true" />
								) : (
									<MinusCircleIcon aria-hidden="true" />
								)}
								{busy
									? "Salvando…"
									: modalAction === "reopen"
										? "Reabrir solicitação"
										: "Dispensar retorno"}
							</Button>
						</div>
					</form>
				)}
			</Modal>
		</>
	);
}
export { StoreDecision };
