interface FlowException {
	title: string;
	description: string;
}
interface FlowStep {
	id: string;
	actor: string;
	title: string;
	summary: string;
	detail: string;
	rationale: string;
	rules: string[];
	exceptions: FlowException[];
	x: number;
	y: number;
}
interface FlowDefinition {
	id: string;
	title: string;
	purpose: string;
	revision: string;
	sourceId: string;
	sourceLabel: string;
	status: string;
	implementation: string;
	entry: string;
	result: string;
	steps: FlowStep[];
	edges: { from: string; to: string; label?: string }[];
	components: { label: string; path: string }[];
}
export type { FlowDefinition, FlowStep };
