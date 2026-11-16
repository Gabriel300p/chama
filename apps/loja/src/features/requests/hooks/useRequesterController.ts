import { useContacts } from "@chama/data";
import { Participants } from "@chama/domain";
import { useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { RequesterSearchSchema } from "../schemas/search";

function useRequesterController() {
	const search = RequesterSearchSchema.parse(useSearch({ strict: false }));
	const pair =
		Participants.find((p) => p.id === search.participant) ?? Participants[0];
	const query = useContacts(pair.id);
	const [detail, setDetail] = useState<string | null>(null);
	return { pair, query, detail, open: setDetail, search };
}
export { useRequesterController };
