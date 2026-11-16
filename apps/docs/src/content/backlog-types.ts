export interface BacklogSource {
	label: string;
	href?: string;
	to?: string;
	hash?: string;
}

export interface BacklogItem {
	id: string;
	title: string;
	status: string;
	problem: string;
	audience: string;
	benefit: string;
	behavior: string;
	current: string;
	dependencies: string;
	questions: string[];
	sources: BacklogSource[];
}

export interface BacklogGroup {
	id: string;
	title: string;
	description: string;
	items: BacklogItem[];
}
