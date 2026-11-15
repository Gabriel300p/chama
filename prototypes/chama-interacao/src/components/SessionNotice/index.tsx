import { useState } from "react";
import { Button } from "#/components/ui/button";

function SessionNotice({ sessionId }: { sessionId: string }) {
	const [acknowledged, setAcknowledged] = useState(sessionId);
	if (acknowledged === sessionId) return null;
	return (
		<div className="notice" aria-live="polite">
			<div>
				<strong>O cenário foi reiniciado.</strong>
				<p>
					Os contatos desta rodada foram atualizados. Suas preferências de
					aparência continuam salvas.
				</p>
			</div>
			<Button variant="outline" onClick={() => setAcknowledged(sessionId)}>
				Entendi
			</Button>
		</div>
	);
}
export { SessionNotice };
