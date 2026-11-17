import type { BacklogConcept } from "../../../shared/content/backlog-highlights";
import { ChatConcept } from "./concepts/ChatConcept";
import { ConfirmationConcept } from "./concepts/ConfirmationConcept";
import { ProfileConcept } from "./concepts/ProfileConcept";
import { SupportConcept } from "./concepts/SupportConcept";
import { ThemeConcept } from "./concepts/ThemeConcept";

const Concepts = {
	chat: ChatConcept,
	support: SupportConcept,
	confirmation: ConfirmationConcept,
	profile: ProfileConcept,
	theme: ThemeConcept,
};
export function ConceptPreview({ concept }: { concept: BacklogConcept }) {
	const Concept = Concepts[concept];
	return <Concept />;
}
