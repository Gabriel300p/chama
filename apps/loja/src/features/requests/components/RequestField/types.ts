import type { RequestData, RequestInput } from "@chama/domain";
import type { Control } from "react-hook-form";

interface RequestFieldProps {
	control: Control<RequestInput, unknown, RequestData>;
	name: keyof RequestInput;
	label: string;
	help?: string;
	placeholder?: string;
	multiline?: boolean;
	onEdit: () => void;
}
export type { RequestFieldProps };
