import { useSetAttentionMinutes } from "@chama/data";
import { DEFAULT_ATTENTION_MINUTES } from "@chama/domain";
import { useToast } from "@chama/ui/composites";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { type AttentionForm, attentionFormSchema } from "../schemas/forms";

function useSettingsForms(savedMinutes: number) {
	const { showToast } = useToast();
	const [baselineMinutes, setBaselineMinutes] = useState(savedMinutes);
	const attention = useForm<AttentionForm>({
		resolver: zodResolver(attentionFormSchema),
		defaultValues: { attentionMinutes: savedMinutes },
		mode: "onBlur",
	});
	const { isDirty } = attention.formState;
	const { reset } = attention;
	// Synchronize the external form system only while no local edit is in progress.
	useEffect(() => {
		if (!isDirty) {
			reset({ attentionMinutes: savedMinutes });
			setBaselineMinutes(savedMinutes);
		}
	}, [savedMinutes, isDirty, reset]);
	const mutation = useSetAttentionMinutes();
	const submitAttention = attention.handleSubmit((data) =>
		mutation.mutate(data.attentionMinutes, {
			onSuccess: (minutes) => {
				attention.reset({ attentionMinutes: minutes });
				setBaselineMinutes(minutes);
				showToast({
					type: "success",
					title: "Tempo de atenção atualizado",
					message: `${minutes} minutos para destacar pendências.`,
				});
			},
		}),
	);
	return {
		attention,
		savedMinutes,
		externallyChanged: isDirty && savedMinutes !== baselineMinutes,
		mutation,
		submitAttention,
		discardAttention: () => {
			attention.reset({ attentionMinutes: savedMinutes });
			setBaselineMinutes(savedMinutes);
			mutation.reset();
		},
		resetAttention: () => {
			attention.reset({ attentionMinutes: DEFAULT_ATTENTION_MINUTES });
			setBaselineMinutes(DEFAULT_ATTENTION_MINUTES);
			mutation.reset();
		},
		dirty: isDirty,
	};
}
export { useSettingsForms };
