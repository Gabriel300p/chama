import type { Participant } from "@chama/domain";

interface RequestFormProps {
	pair: Participant;
	onExisting: (id: string) => void;
}
export type { RequestFormProps };
