import type { ReactNode } from "react";

interface FieldProps {
	id: string;
	label: string;
	description?: string;
	error?: string;
	children: ReactNode;
}
export type { FieldProps };
