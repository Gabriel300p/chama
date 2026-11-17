export interface SearchDocument {
	path: string;
	pageTitle: string;
	pageLabel: string;
	category: string;
	sectionId: string;
	sectionTitle: string;
	text: string;
}
export interface SearchResult extends SearchDocument {
	key: string;
	score: number;
	excerpt: string;
}
export interface SearchTarget {
	path: string;
	sectionId: string;
}
