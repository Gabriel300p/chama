import { type Contact, contactMetrics } from "@chama/domain";
import { MetricCard } from "@chama/ui";

function Overview({ contacts }: { contacts: Contact[] }) {
	const m = contactMetrics(contacts);
	return (
		<section aria-label="Indicadores dos contatos" className="metrics">
			<MetricCard layout="inline" label="Solicitações" value={m.total} />
			<MetricCard
				layout="inline"
				label="Aguardando retorno"
				value={m.pending}
			/>
			<MetricCard
				layout="inline"
				label="Conversas confirmadas"
				value={m.attended}
			/>
			<MetricCard
				layout="inline"
				label="Tempo médio até conversar"
				value={m.averageMinutes === null ? "—" : `${m.averageMinutes} min`}
			/>
		</section>
	);
}
export { Overview };
