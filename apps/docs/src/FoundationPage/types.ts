import type { ReactNode } from "react";

export interface FoundationSection {
	id: string;
	label: string;
}
export interface FoundationLayoutProps {
	label?: string;
	title: string;
	description: string;
	sections: FoundationSection[];
	children: ReactNode;
}
