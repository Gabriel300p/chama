import { Button, Input } from "@chama/ui/primitives";
import { CircleNotchIcon } from "@phosphor-icons/react";
import type { useSettingsForms } from "../hooks/useSettingsForms";

function AttentionSettings({
	forms,
}: {
	forms: ReturnType<typeof useSettingsForms>;
}) {
	const { attention, mutation } = forms;
	return (
		<form
			noValidate
			onSubmit={forms.submitAttention}
			className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between"
		>
			<div className="min-w-0">
				<h3 className="themed:font-brand-heading themed:font-display text-sm font-semibold">
					Tempo de atenção
				</h3>
				<p
					id="attention-description"
					className="mt-1 text-sm text-muted-foreground"
				>
					Destaca contatos que aguardam há mais tempo. Não altera o atendimento.
				</p>
				{forms.dirty && (
					<output className="mt-2 block text-xs text-muted-foreground">
						Alterações não salvas
					</output>
				)}
				{forms.externallyChanged && (
					<output className="mt-2 block text-xs text-warning">
						O valor salvo mudou para {forms.savedMinutes} minutos. Sua edição
						foi preservada. Salve para substituí-lo ou descarte para usar o
						valor salvo.
					</output>
				)}
				{attention.formState.errors.attentionMinutes && (
					<p
						id="attention-minutes-error"
						role="alert"
						className="mt-2 text-sm text-destructive"
					>
						{attention.formState.errors.attentionMinutes.message}
					</p>
				)}
				{mutation.isError && (
					<p role="alert" className="mt-2 text-sm text-destructive">
						Não foi possível salvar o tempo de atenção. Tente novamente.
					</p>
				)}
			</div>
			<fieldset
				disabled={mutation.isPending}
				className="flex shrink-0 flex-wrap items-end gap-2"
			>
				<div className="w-20">
					<label
						htmlFor="attention-minutes"
						className="mb-2 block text-sm font-medium"
					>
						Minutos
					</label>
					<Input
						id="attention-minutes"
						type="number"
						min={1}
						step={1}
						variant="filled"
						aria-label="Tempo de atenção, em minutos"
						aria-describedby={`attention-description${attention.formState.errors.attentionMinutes ? " attention-minutes-error" : ""}`}
						aria-invalid={Boolean(attention.formState.errors.attentionMinutes)}
						{...attention.register("attentionMinutes", {
							valueAsNumber: true,
						})}
					/>
				</div>
				{forms.dirty && (
					<Button
						type="button"
						variant="ghost"
						className="min-h-12 px-3"
						onClick={forms.discardAttention}
					>
						Descartar
					</Button>
				)}
				<Button
					type="submit"
					variant="brand"
					className="relative min-h-12 px-3"
					aria-label="Salvar tempo de atenção"
					aria-busy={mutation.isPending}
					disabled={!forms.dirty || mutation.isPending}
				>
					<span className={mutation.isPending ? "opacity-0" : undefined}>
						Salvar
					</span>
					{mutation.isPending && (
						<CircleNotchIcon
							aria-hidden="true"
							className="absolute size-4 animate-spin motion-reduce:animate-none"
						/>
					)}
				</Button>
			</fieldset>
		</form>
	);
}
export { AttentionSettings };
