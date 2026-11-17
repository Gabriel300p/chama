import { useRecordReturn, useRefreshContacts } from "@chama/data";
import {
	type Contact,
	ContactServiceError,
	type ReturnData,
	returnDataSchema,
	returnOptions,
} from "@chama/domain";
import { Button } from "@chama/ui/button";
import { Select } from "@chama/ui/select";
import { Textarea } from "@chama/ui/textarea";
import { useToast } from "@chama/ui/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Drawer } from "vaul";
import type { z } from "zod";

function RecordReturnDrawer({
	contact,
	close,
	completed,
}: {
	contact: Contact;
	close: () => void;
	completed: () => void;
}) {
	const refresh = useRefreshContacts();
	const mutation = useRecordReturn();
	const { showToast } = useToast();
	const [message, setMessage] = useState("");
	const [blocked, setBlocked] = useState(false);
	const [uncertain, setUncertain] = useState(false);
	const [checking, setChecking] = useState(false);
	const operation = useRef<{ id: string; data: ReturnData } | null>(null);
	const saving = useRef(false);
	const opener = useRef(
		document.activeElement instanceof HTMLElement
			? document.activeElement
			: null,
	);
	const form = useForm<z.input<typeof returnDataSchema>, unknown, ReturnData>({
		resolver: zodResolver(returnDataSchema),
		defaultValues: { comment: "" },
	});
	const busy = mutation.isPending || checking;
	function accepted() {
		showToast({
			type: "info",
			title: "Retorno registrado",
			message: "O resultado já está disponível para a Loja e o Admin.",
		});
		close();
		completed();
	}
	async function reconcile() {
		setChecking(true);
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
					"O contato mudou. Volte e confira o histórico antes de abrir um novo registro.",
				);
			} else
				setMessage(
					"O estado foi consultado. O registro não foi encontrado; você pode tentar salvar novamente.",
				);
		} catch {
			setUncertain(true);
			setMessage(
				"Ainda não foi possível consultar o estado. Seus campos foram preservados.",
			);
		} finally {
			setChecking(false);
		}
	}
	async function submit(data: ReturnData) {
		if (saving.current || blocked || uncertain) return;
		if (!operation.current)
			operation.current = { id: crypto.randomUUID(), data };
		saving.current = true;
		try {
			await mutation.mutateAsync({
				id: contact.id,
				data: {
					...operation.current.data,
					operationId: operation.current.id,
					expectedVersion: contact.version,
					sessionId: contact.operationSessionId,
					courierId: contact.courierId,
				},
			});
			accepted();
		} catch (error) {
			setMessage(
				error instanceof Error ? error.message : "Não foi possível salvar.",
			);
			if (
				error instanceof ContactServiceError &&
				["stale_contact", "session_changed", "operation_conflict"].includes(
					error.code,
				)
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
		}
	}
	return (
		<Drawer.Root
			open
			onOpenChange={(open) => {
				if (!open && !saving.current && !busy) close();
			}}
			dismissible={!busy}
			shouldScaleBackground={false}
		>
			<Drawer.Portal>
				<Drawer.Overlay className="fixed inset-0 z-30 bg-black/75 backdrop-blur-sm" />
				<Drawer.Content
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						if (opener.current?.isConnected)
							opener.current.focus({ preventScroll: true });
					}}
					className="courier-drawer fixed bottom-0 left-1/2 z-31 flex max-h-[88dvh] w-full max-w-120 flex-col rounded-t-3xl bg-(--surface) px-6 pt-3 pb-[max(24px,env(safe-area-inset-bottom))] font-(family-name:--font-body) text-(--text) shadow-2xl outline-none"
				>
					<Drawer.Handle className="mx-auto mb-6 h-1 w-10 bg-(--muted)" />
					<Drawer.Title className="font-(family-name:--font-display) text-2xl font-semibold">
						Como foi o contato?
					</Drawer.Title>
					<Drawer.Description className="mt-2 text-sm text-(--muted)">
						Pedido {contact.reference} · {contact.store}
					</Drawer.Description>
					<form
						className="mt-6 grid min-h-0 gap-4 overflow-y-auto overscroll-contain"
						onSubmit={form.handleSubmit(submit)}
					>
						<div className="grid gap-2">
							<label htmlFor="return-outcome" className="text-sm font-semibold">
								Resultado do contato *
							</label>
							<Select
								id="return-outcome"
								className="bg-(--surface-raised) text-(--text) focus-visible:outline-(--sage)"
								defaultValue=""
								disabled={busy || Boolean(operation.current)}
								aria-invalid={Boolean(form.formState.errors.outcome)}
								aria-describedby="return-outcome-error"
								{...form.register("outcome")}
							>
								<option value="" disabled>
									Selecione o resultado
								</option>
								{returnOptions.map((option) => (
									<option key={option.value} value={option.value}>
										{option.label}
									</option>
								))}
							</Select>
							{form.formState.errors.outcome && (
								<p
									id="return-outcome-error"
									role="alert"
									className="text-sm text-(--attention)"
								>
									Escolha um resultado.
								</p>
							)}
						</div>
						<div className="grid gap-2">
							<label htmlFor="return-comment" className="text-sm font-semibold">
								Comentário{" "}
								{form.watch("outcome") === "other" ? "*" : "(opcional)"}
							</label>
							<Textarea
								id="return-comment"
								className="bg-(--surface-raised) text-(--text) focus-visible:outline-(--sage)"
								rows={3}
								maxLength={500}
								readOnly={busy || Boolean(operation.current)}
								aria-invalid={Boolean(form.formState.errors.comment)}
								aria-describedby="return-comment-help"
								{...form.register("comment")}
							/>
							<p id="return-comment-help" className="text-xs text-(--muted)">
								{form.formState.errors.comment?.message ??
									"Até 500 caracteres. Obrigatório em Outro motivo."}
							</p>
						</div>
						<p className="text-xs leading-relaxed text-(--muted)">
							Tentativas e impedimentos continuam pendentes. Registrar não
							comprova uma ligação.
						</p>
						{message && (
							<p
								role="alert"
								className="text-sm leading-relaxed text-(--attention)"
							>
								{message}
							</p>
						)}
						{uncertain && (
							<Button
								type="button"
								variant="secondary"
								className="min-h-12 bg-(--surface-raised) text-(--text) hover:bg-(--surface-hover) focus-visible:outline-2 focus-visible:outline-(--sage)"
								disabled={busy}
								onClick={() => void reconcile()}
							>
								Consultar estado
							</Button>
						)}
						<div className="grid grid-cols-2 gap-3 pt-2">
							<Button
								type="button"
								variant="secondary"
								className="min-h-12 bg-(--surface-raised) text-(--text) hover:bg-(--surface-hover) focus-visible:outline-2 focus-visible:outline-(--sage)"
								disabled={busy}
								onClick={close}
							>
								Voltar
							</Button>
							<Button type="submit" disabled={busy || blocked || uncertain}>
								{busy ? "Salvando…" : "Registrar"}
							</Button>
						</div>
					</form>
				</Drawer.Content>
			</Drawer.Portal>
		</Drawer.Root>
	);
}
export { RecordReturnDrawer };
