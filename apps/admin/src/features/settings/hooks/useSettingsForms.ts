import { useSetAttentionMinutes } from "@chama/data";
import { useToast } from "@chama/ui/composites";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTablePreferences } from "../../../shared/preferences/context";
import {
	type TablePreferences,
	tablePreferencesSchema,
} from "../../../shared/preferences/schema";
import { type AttentionForm, attentionFormSchema } from "../schemas/forms";

function useSettingsForms(initialMinutes: number) {
	const { showToast } = useToast();
	const { preferences, save } = useTablePreferences();
	const attention = useForm<AttentionForm>({
		resolver: zodResolver(attentionFormSchema),
		defaultValues: { attentionMinutes: initialMinutes },
		mode: "onBlur",
	});
	const table = useForm<TablePreferences>({
		resolver: zodResolver(tablePreferencesSchema),
		defaultValues: preferences,
	});
	const mutation = useSetAttentionMinutes();
	const [tableError, setTableError] = useState<string | null>(null);
	const submitAttention = attention.handleSubmit((data) => {
		mutation.mutate(data.attentionMinutes, {
			onSuccess: (minutes) => {
				attention.reset({ attentionMinutes: minutes });
				showToast({ type: "success", title: "Tempo de atenção atualizado." });
			},
		});
	});
	const submitTable = table.handleSubmit((data) => {
		setTableError(null);
		try {
			save(data);
			table.reset(data);
			showToast({
				type: "success",
				title: "Preferências da tabela salvas neste navegador.",
			});
		} catch {
			setTableError(
				"Não foi possível salvar neste navegador. Suas alterações continuam no formulário.",
			);
		}
	});
	return {
		attention,
		table,
		mutation,
		tableError,
		submitAttention,
		submitTable,
		discardAttention: () => {
			attention.reset();
			mutation.reset();
		},
		discardTable: () => {
			table.reset(preferences);
			setTableError(null);
		},
		dirty: attention.formState.isDirty || table.formState.isDirty,
	};
}
export { useSettingsForms };
