import type { RequestData, RequestInput } from "@chama/domain";
import type { UseFormReturn } from "react-hook-form";

interface ReturnDetailsProps {
	form: UseFormReturn<RequestInput, unknown, RequestData>;
	onEdit: () => void;
}
export type { ReturnDetailsProps };
