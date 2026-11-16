import { useContactRuntime, useSetAvailability } from "@chama/data";
import type { Participant, StoreAvailability } from "@chama/domain";
import { Field } from "@chama/ui/forms";
import { Button, Textarea } from "@chama/ui/primitives";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { DialogFrame } from "../../../shared/components/DialogFrame";
import { type PauseForm, pauseFormSchema } from "../schemas/forms";

function AvailabilityDialog({
	store,
	pair,
	close,
	saved,
}: {
	store: StoreAvailability;
	pair: Participant;
	close: () => void;
	saved: () => void;
}) {
	const { service } = useContactRuntime();
	const mutation = useSetAvailability();
	const form = useForm<PauseForm>({
		resolver: zodResolver(pauseFormSchema),
		defaultValues: { reason: "" },
		mode: "onBlur",
	});
	const resume = store.paused;
	const commit = (reason?: string) => {
		if (!mutation.isPending)
			mutation.mutate(
				resume
					? { storeId: store.storeId, paused: false }
					: { storeId: store.storeId, paused: true, reason: reason ?? "" },
				{
					onSuccess: () => {
						saved();
						close();
					},
				},
			);
	};
	return (
		<DialogFrame
			open
			close={close}
			busy={mutation.isPending}
			title={resume ? "Retomar solicitações?" : "Pausar solicitações?"}
			description={`${pair.store} · ${pair.courier}`}
		>
			<p className="mb-5 text-sm leading-relaxed text-muted-foreground">
				{service.subscribe
					? resume
						? "A loja volta a receber novas solicitações. O motivo da pausa atual será removido."
						: "Novas solicitações desta loja serão bloqueadas. Contatos anteriores e outras lojas permanecem disponíveis."
					: resume
						? "A loja volta a aparecer como disponível neste Admin. O motivo da pausa atual será removido."
						: "A loja aparece como pausada neste Admin. Os contatos anteriores continuam disponíveis."}{" "}
				{!service.subscribe &&
					"Esta demonstração ainda não altera o app da loja."}
			</p>
			<form
				noValidate
				onSubmit={
					resume
						? (event) => {
								event.preventDefault();
								commit();
							}
						: form.handleSubmit((data) => commit(data.reason))
				}
			>
				{!resume && (
					<fieldset disabled={mutation.isPending}>
						<Field
							id={`pause-reason-${store.storeId}`}
							label="Motivo da pausa"
							description="Obrigatório. Até 500 caracteres."
							error={form.formState.errors.reason?.message}
						>
							<Textarea
								id={`pause-reason-${store.storeId}`}
								maxLength={500}
								aria-invalid={Boolean(form.formState.errors.reason)}
								aria-describedby={`pause-reason-${store.storeId}-help`}
								placeholder="Explique por que a loja ficará pausada."
								{...form.register("reason")}
							/>
						</Field>
					</fieldset>
				)}
				{mutation.isError && (
					<p className="mt-4 text-sm text-destructive" role="alert">
						Não foi possível alterar a disponibilidade. Seu estado anterior foi
						mantido. Tente novamente.
					</p>
				)}
				<div className="mt-6 flex flex-wrap justify-end gap-3">
					<Button
						type="button"
						variant="ghost"
						className="min-h-12"
						disabled={mutation.isPending}
						onClick={close}
					>
						Cancelar
					</Button>
					<Button
						type="submit"
						variant="brand"
						className="min-h-12"
						disabled={mutation.isPending}
					>
						{mutation.isPending
							? "Salvando…"
							: resume
								? "Confirmar retomada"
								: "Confirmar pausa"}
					</Button>
				</div>
			</form>
		</DialogFrame>
	);
}
export { AvailabilityDialog };
