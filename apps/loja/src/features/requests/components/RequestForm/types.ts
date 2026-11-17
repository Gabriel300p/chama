import type { Contact, Participant } from "@chama/domain";

interface RequestFormProps {
	pair: Participant;
	selected?: Contact;
	select: (id: string) => void;
	compose: () => void;
	onSending: (sending: boolean) => void;
	focus: boolean;
}
export type { RequestFormProps };
