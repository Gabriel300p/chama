import { attentionMinutesSchema, pauseReasonSchema } from "@chama/domain";
import { z } from "zod";

const attentionFormSchema = z.object({
	attentionMinutes: attentionMinutesSchema,
});
const pauseFormSchema = z.object({ reason: pauseReasonSchema });
type AttentionForm = z.infer<typeof attentionFormSchema>;
type PauseForm = z.infer<typeof pauseFormSchema>;
export { attentionFormSchema, pauseFormSchema };
export type { AttentionForm, PauseForm };
