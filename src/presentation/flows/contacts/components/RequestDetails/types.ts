import type { ContactRequest } from "#/domain/chama/types";

interface RequestDetailsProps {
	request: ContactRequest | null;
	onClose: () => void;
}

export type { RequestDetailsProps };
