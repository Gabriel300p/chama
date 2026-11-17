import { usePushTarget } from "@chama/data";
import { HttpPushService } from "@chama/transport";
import { useEffect, useState } from "react";

const pushService = new HttpPushService();
export function usePushEntry(shared: boolean) {
	const [entry] = useState(() => {
		const params = new URLSearchParams(location.search);
		return {
			contact: shared ? params.get("contact") : null,
			operation: shared ? params.get("operation") : null,
		};
	});
	const [resolved, setResolved] = useState<{ contactId?: string } | null>(null);
	const target = usePushTarget(
		pushService,
		resolved ? null : entry.operation,
		resolved ? null : entry.contact,
	);
	const [notice, setNotice] = useState<string | null>(null);
	useEffect(() => {
		if (!target.data || resolved) return;
		setResolved(target.data.valid ? { contactId: target.data.contactId } : {});
		const url = new URL(location.href);
		// Consume this navigation once, preserving participant and other parameters.
		if (
			url.searchParams.get("contact") === entry.contact &&
			url.searchParams.get("operation") === entry.operation
		) {
			url.searchParams.delete("contact");
			url.searchParams.delete("operation");
			history.replaceState(history.state, "", url);
		}
		if (!target.data.valid)
			setNotice(
				target.data.reason === "expired"
					? "Este aviso pertence a uma demonstração que já terminou. Seus contatos atuais aparecem abaixo."
					: "Esta solicitação não está mais disponível. Seus contatos atuais aparecem abaixo.",
			);
	}, [target.data, entry, resolved]);
	return {
		initialContactId: resolved?.contactId,
		opening:
			!!entry.contact && !!entry.operation && !resolved && !target.isError,
		error: !resolved && target.isError,
		retry: () => void target.refetch(),
		notice,
		dismiss: () => setNotice(null),
	};
}
