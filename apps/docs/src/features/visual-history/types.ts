export interface VisualRevision {
	id: string;
	date: string;
	title: string;
	image: string;
	alt: string;
	context: string;
	change: string;
	reading: string;
	sourcePath: string;
	commit: string;
}

export interface AppHistory {
	name: string;
	description: string;
	appUrl: string;
	revisions: VisualRevision[];
}
