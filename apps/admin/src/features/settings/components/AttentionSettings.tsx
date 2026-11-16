import { Field } from "@chama/ui/forms";
import { Input } from "@chama/ui/primitives";
import { panel, sectionHeading } from "../../../shared/components/styles";
import type { useSettingsForms } from "../hooks/useSettingsForms";
import { FormActions } from "./FormActions";

function AttentionSettings({
	forms,
}: {
	forms: ReturnType<typeof useSettingsForms>;
}) {
	const { attention, mutation } = forms;
	return (
		<section className={panel} aria-labelledby="attention-heading">
			<h2 id="attention-heading" className={sectionHeading}>
				Quando uma pendência precisa de atenção?
			</h2>
			<p className="mt-2 max-w-2xl text-sm text-muted-foreground">
				Esse tempo destaca quem espera há mais tempo e envia um único lembrete
				aos aparelhos com avisos ativados. Vale para todas as lojas e não
				representa um prazo de atendimento.
			</p>
			<form noValidate onSubmit={forms.submitAttention} className="mt-6">
				<fieldset disabled={mutation.isPending} className="max-w-sm">
					<Field
						id="attention-minutes"
						label="Tempo de atenção, em minutos"
						description="Ao alcançar esse tempo, a pendência ganha destaque e pode gerar um lembrete no celular."
						error={attention.formState.errors.attentionMinutes?.message}
					>
						<Input
							id="attention-minutes"
							type="number"
							min={1}
							step={1}
							variant="filled"
							aria-describedby="attention-minutes-help"
							aria-invalid={Boolean(
								attention.formState.errors.attentionMinutes,
							)}
							{...attention.register("attentionMinutes", {
								valueAsNumber: true,
							})}
						/>
					</Field>
				</fieldset>
				{mutation.isError && (
					<p role="alert" className="mt-4 text-sm text-destructive">
						Não foi possível salvar o tempo de atenção. Tente novamente.
					</p>
				)}
				<FormActions
					dirty={attention.formState.isDirty}
					busy={mutation.isPending}
					discard={forms.discardAttention}
				/>
			</form>
		</section>
	);
}
export { AttentionSettings };
