import type { ReactNode } from "react";

interface DocSection {
	id: string;
	title: string;
	content: ReactNode;
}
interface DocPageProps {
	wide?: boolean;
	category: string;
	title: string;
	description: string;
	sections: DocSection[];
}
export type { DocPageProps };
