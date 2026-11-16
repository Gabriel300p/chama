import { useSetAttentionMinutes } from "@chama/data";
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
	const [attentionSaved, setAttentionSaved] = useState(false);
	const [tableSaved, setTableSaved] = useState(false);
	const [tableError, setTableError] = useState<string | null>(null);
	const submitAttention = attention.handleSubmit((data) => {
		setAttentionSaved(false);
		mutation.mutate(data.attentionMinutes, {
			onSuccess: (minutes) => {
				attention.reset({ attentionMinutes: minutes });
				setAttentionSaved(true);
			},
		});
	});
	const submitTable = table.handleSubmit((data) => {
		setTableSaved(false);
		setTableError(null);
		try {
			save(data);
			table.reset(data);
			setTableSaved(true);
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
		attentionSaved,
		tableSaved,
		tableError,
		submitAttention,
		submitTable,
		discardAttention: () => {
			attention.reset();
			mutation.reset();
			setAttentionSaved(false);
		},
		discardTable: () => {
			table.reset(preferences);
			setTableError(null);
			setTableSaved(false);
		},
		dirty: attention.formState.isDirty || table.formState.isDirty,
	};
}
export { useSettingsForms };
