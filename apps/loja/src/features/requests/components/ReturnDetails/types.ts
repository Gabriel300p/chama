import type { Participant, RequestData, RequestInput } from "@chama/domain";
import type { UseFormReturn } from "react-hook-form";

interface ReturnDetailsProps {
	form: UseFormReturn<RequestInput, unknown, RequestData>;
	onEdit: () => void;
	courier: Participant["courier"];
}
export type { ReturnDetailsProps };
