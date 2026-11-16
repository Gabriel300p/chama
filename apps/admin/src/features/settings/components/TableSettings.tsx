import { Field } from "@chama/ui/forms";
import { Select } from "@chama/ui/primitives";
import { panel, sectionHeading } from "../../../shared/components/styles";
import type { useSettingsForms } from "../hooks/useSettingsForms";
import { FormActions } from "./FormActions";

function TableSettings({
	forms,
}: {
	forms: ReturnType<typeof useSettingsForms>;
}) {
	const { table } = forms;
	return (
		<section className={panel} aria-labelledby="table-settings-heading">
			<h2 id="table-settings-heading" className={sectionHeading}>
				A tabela do seu jeito
			</h2>
			<p className="mt-2 text-sm text-muted-foreground">
				Estas preferências ficam salvas neste navegador e também organizam os
				cards no celular.
			</p>
			<form noValidate onSubmit={forms.submitTable} className="mt-7">
				<fieldset>
					<legend className="mb-3 text-sm font-semibold">
						Colunas visíveis
					</legend>
					<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
						{[
							{ key: "store", label: "Loja / contato" },
							{ key: "courier", label: "Entregador" },
							{ key: "waiting", label: "Espera" },
						].map((item) => (
							<label
								key={item.key}
								className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl bg-secondary/65 px-4 text-sm"
							>
								<input
									type="checkbox"
									className="size-5 shrink-0 accent-primary"
									{...table.register(
										`columns.${item.key as "store" | "courier" | "waiting"}`,
									)}
								/>
								{item.label}
							</label>
						))}
					</div>
					<p className="mt-3 text-xs text-muted-foreground">
						Pedido e data, situação e acesso aos detalhes ficam sempre
						disponíveis.
					</p>
				</fieldset>
				<div className="mt-7 grid gap-5 sm:grid-cols-2">
					<Field
						id="table-density"
						label="Densidade"
						description="Ajusta o espaço entre as informações."
					>
						<Select
							id="table-density"
							aria-describedby="table-density-help"
							{...table.register("density")}
						>
							<option value="comfortable">Confortável</option>
							<option value="compact">Compacta</option>
						</Select>
					</Field>
					<Field
						id="table-page-size"
						label="Quantidade padrão por página"
						description="Links com quantidade explícita mantêm sua própria consulta."
					>
						<Select
							id="table-page-size"
							aria-describedby="table-page-size-help"
							{...table.register("pageSize", { valueAsNumber: true })}
						>
							{[10, 25, 50].map((size) => (
								<option key={size}>{size}</option>
							))}
						</Select>
					</Field>
				</div>
				{forms.tableError && (
					<p role="alert" className="mt-4 text-sm text-destructive">
						{forms.tableError}
					</p>
				)}
				{forms.tableSaved && !table.formState.isDirty && (
					<output className="mt-4 text-sm text-[var(--status-attended)]">
						Preferências da tabela salvas neste navegador.
					</output>
				)}
				<FormActions
					dirty={table.formState.isDirty}
					discard={forms.discardTable}
				/>
			</form>
		</section>
	);
}
export { TableSettings };
