import { type Contact, timeLabel } from "@chama/domain";
import { Feedback, Input, Pagination, Status } from "@chama/ui";
import { ArrowUpRightIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { z } from "zod";

const HistorySchema = z.object({
	search: z.string().catch(""),
	status: z.enum(["all", "pending", "attended"]).catch("all"),
	page: z.coerce.number().int().positive().catch(1),
});
function History({
	contacts,
	open,
}: {
	contacts: Contact[];
	open: (id: string) => void;
}) {
	const raw = useSearch({ strict: false });
	const value = HistorySchema.parse(raw);
	const navigate = useNavigate();
	const update = (patch: Partial<z.infer<typeof HistorySchema>>) =>
		void navigate({
			to: "/contatos",
			search: { ...raw, ...value, page: 1, ...patch },
			resetScroll: false,
		});
	const rows = contacts
		.filter(
			(c) =>
				(value.status === "all" || c.status === value.status) &&
				c.reference.toLowerCase().includes(value.search.trim().toLowerCase()),
		)
		.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
	const page = Math.min(value.page, Math.max(1, Math.ceil(rows.length / 10)));
	return (
		<section className="history-panel">
			<div className="history-toolbar">
				<Input
					aria-label="Buscar referência"
					placeholder="Buscar referência…"
					leftIcon={<MagnifyingGlassIcon size={20} />}
					value={value.search}
					onChange={(e) => update({ search: e.target.value })}
				/>
				<select
					aria-label="Situação"
					value={value.status}
					onChange={(e) =>
						update({ status: HistorySchema.shape.status.parse(e.target.value) })
					}
				>
					<option value="all">Todos os contatos</option>
					<option value="pending">Aguardando retorno</option>
					<option value="attended">Conversas confirmadas</option>
				</select>
			</div>
			{rows.length ? (
				<ul className="history-list">
					{rows.slice((page - 1) * 10, page * 10).map((c) => (
						<li key={c.id}>
							<button type="button" onClick={() => open(c.id)}>
								<div>
									<strong>Pedido {c.reference}</strong>
									<p>{c.message}</p>
								</div>
								<Status status={c.status} />
								<time dateTime={c.createdAt}>
									{new Date(c.createdAt).toLocaleDateString("pt-BR", {
										timeZone: "America/Sao_Paulo",
										day: "2-digit",
										month: "2-digit",
									})}{" "}
									· {timeLabel(c.createdAt)}
								</time>
								<ArrowUpRightIcon size={20} aria-hidden="true" />
							</button>
						</li>
					))}
				</ul>
			) : (
				<Feedback empty="Nenhum contato por aqui" />
			)}
			<Pagination
				page={page}
				total={rows.length}
				onChange={(page) => update({ page })}
			/>
		</section>
	);
}
export { History, HistorySchema };
