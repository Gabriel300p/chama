import {
	useContactRuntime,
	useRefreshContacts,
	useReopenContact,
} from "@chama/data";
import {
	type Contact,
	ContactServiceError,
	canReopen,
	type ReopenData,
	reopenDataSchema,
	reopenOptions,
} from "@chama/domain";
import { Button } from "@chama/ui/button";
import { Select } from "@chama/ui/select";
import { Textarea } from "@chama/ui/textarea";
import { useToast } from "@chama/ui/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { useMinuteClock } from "../hooks/useMinuteClock";

function ReopenContact({
	contact: currentContact,
	onBusy,
}: {
	contact: Contact;
	onBusy?: (busy: boolean) => void;
}) {
	useMinuteClock();
	const { service } = useContactRuntime();
	const refresh = useRefreshContacts();
	const mutation = useReopenContact();
	const { showToast } = useToast();
	const [draft, setDraft] = useState<Contact | null>(null);
	const contact = draft ?? currentContact;
	const open = draft !== null;
	const setOpen = (value: boolean) => setDraft(value ? currentContact : null);
	const [message, setMessage] = useState("");
	const [blocked, setBlocked] = useState(false);
	const [uncertain, setUncertain] = useState(false);
	const [checking, setChecking] = useState(false);
	const saving = useRef(false);
	const operation = useRef<{ id: string; data: ReopenData } | null>(null);
	const id = useId();
	const form = useForm<z.input<typeof reopenDataSchema>, unknown, ReopenData>({
		resolver: zodResolver(reopenDataSchema),
		defaultValues: { comment: "" },
	});
	const busy = checking || mutation.isPending;
	const available = canReopen(contact, service.now?.() ?? Date.now());
	function accepted() {
		setOpen(false);
		showToast({
			type: "info",
			title: "Contato reaberto",
			message: `Pedido ${contact.reference} voltou às pendências do entregador.`,
		});
	}
	async function reconcile() {
		setChecking(true);
		onBusy?.(true);
		try {
			const current = (await refresh()).find((row) => row.id === contact.id);
			if (
				current?.operationSessionId === contact.operationSessionId &&
				current.events.some(
					(event) => event.operationId === operation.current?.id,
				)
			) {
				accepted();
				return;
			}
			setUncertain(false);
			if (
				!current ||
				current.operationSessionId !== contact.operationSessionId ||
				current.version !== contact.version
			) {
				setBlocked(true);
				setMessage(
					"O contato mudou. Volte e confira o histórico antes de contestar novamente.",
				);
			} else
				setMessage(
					"O estado foi consultado. A reabertura não foi encontrada; você pode tentar salvar novamente.",
				);
		} catch {
			setUncertain(true);
			setMessage(
				"Ainda não foi possível consultar o estado. Seus campos foram preservados.",
			);
		} finally {
			setChecking(false);
			onBusy?.(false);
		}
	}
	async function submit(data: ReopenData) {
		if (saving.current || blocked || uncertain) return;
		if (!operation.current)
			operation.current = { id: crypto.randomUUID(), data };
		saving.current = true;
		onBusy?.(true);
		try {
			await mutation.mutateAsync({
				id: contact.id,
				data: {
					...operation.current.data,
					operationId: operation.current.id,
					expectedVersion: contact.version,
					sessionId: contact.operationSessionId,
					storeId: contact.storeId,
				},
			});
			accepted();
		} catch (error) {
			setMessage(
				error instanceof Error ? error.message : "Não foi possível reabrir.",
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
			saving.current = false;
			onBusy?.(false);
		}
	}
	if (contact.status === "pending") return null;
	if (!available && !open)
		return (
			<p className="my-4 text-xs leading-relaxed text-muted-foreground">
				O prazo de 24 horas para contestar terminou. Para uma nova necessidade,
				solicite outro retorno.
			</p>
		);
	if (!open)
		return (
			<Button
				type="button"
				variant="secondary"
				className="my-4 min-h-12 w-full"
				onClick={() => setOpen(true)}
			>
				Contestar encerramento
			</Button>
		);
	return (
		<form
			className="my-5 grid gap-4 rounded-2xl bg-secondary/35 p-5"
			onSubmit={form.handleSubmit(submit)}
		>
			<div>
				<h3 className="font-display text-lg font-semibold">
					Contestar encerramento
				</h3>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					O mesmo contato voltará às pendências do entregador. O histórico será
					preservado. Prazo: 24 horas após o encerramento.
				</p>
			</div>
			<div className="grid gap-2">
				<label htmlFor={`${id}-reason`} className="text-sm font-semibold">
					Motivo *
				</label>
				<Select
					id={`${id}-reason`}
					defaultValue=""
					disabled={busy || Boolean(operation.current)}
					aria-invalid={Boolean(form.formState.errors.reason)}
					aria-describedby={`${id}-reason-error`}
					{...form.register("reason")}
				>
					<option value="" disabled>
						Selecione o motivo
					</option>
					{reopenOptions.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</Select>
				{form.formState.errors.reason && (
					<p
						id={`${id}-reason-error`}
						role="alert"
						className="text-sm text-destructive"
					>
						Escolha um motivo.
					</p>
				)}
			</div>
			<div className="grid gap-2">
				<label htmlFor={`${id}-comment`} className="text-sm font-semibold">
					Observação {form.watch("reason") === "other" ? "*" : "(opcional)"}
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
					{form.formState.errors.comment?.message ??
						"Até 500 caracteres. Obrigatória em Outro motivo."}
				</p>
			</div>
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
						setOpen(false);
						form.reset();
						operation.current = null;
						setMessage("");
						setBlocked(false);
						setUncertain(false);
					}}
				>
					Voltar
				</Button>
				<Button type="submit" disabled={busy || blocked || uncertain}>
					{busy ? "Salvando…" : "Reabrir contato"}
				</Button>
			</div>
		</form>
	);
}
export { ReopenContact };
