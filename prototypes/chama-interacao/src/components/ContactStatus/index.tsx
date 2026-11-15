import { Check, Clock3 } from "lucide-react";
import { Badge } from "#/components/ui/badge";

function ContactStatus({ status }: { status: "pendente" | "atendida" }) {
	const attended = status === "atendida";
	return (
		<Badge
			variant="outline"
			className="contact-status"
			data-attended={attended}
		>
			{attended ? <Check aria-hidden="true" /> : <Clock3 aria-hidden="true" />}
			{attended ? "Conversa confirmada" : "Aguardando retorno"}
		</Badge>
	);
}
export { ContactStatus };
