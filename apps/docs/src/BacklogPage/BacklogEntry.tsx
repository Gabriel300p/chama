import { Link } from "@tanstack/react-router";
import type { BacklogItem } from "../content/backlog-types";

function BacklogEntry({ item }: { item: BacklogItem }) {
	return (
		<div
			id={item.id.toLowerCase()}
			className="scroll-mt-28 py-6"
			data-backlog-id={item.id}
		>
			<p className="mb-2 text-sm text-muted-foreground">
				<a
					href={`#${item.id.toLowerCase()}`}
					aria-label={`Link para ${item.id}: ${item.title}`}
				>
					{item.id}
				</a>
				{" · "}
				{item.status}
			</p>
			<h3 className="font-display text-2xl font-semibold leading-tight">
				{item.title}
			</h3>
			<p className="mt-3">{item.behavior}</p>
			<details className="mt-4">
				<summary className="min-h-11 w-fit cursor-pointer py-2 text-brand-link transition-colors duration-160 motion-reduce:transition-none">
					Consultar ficha de produto · {item.id}
				</summary>
				<dl className="mt-4 grid gap-5">
					{[
						["Problema", item.problem],
						["Públicos envolvidos", item.audience],
						["Benefício esperado", item.benefit],
						["Situação atual", item.current],
						["Dependências", item.dependencies],
					].map(([label, text]) => (
						<div key={label}>
							<dt className="font-semibold text-foreground">{label}</dt>
							<dd className="mt-1 text-muted-foreground">{text}</dd>
						</div>
					))}
					<div>
						<dt className="font-semibold text-foreground">
							Perguntas para o detalhamento
						</dt>
						<dd>
							<ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
								{item.questions.map((question) => (
									<li key={question}>{question}</li>
								))}
							</ul>
						</dd>
					</div>
					<div>
						<dt className="font-semibold text-foreground">Origem</dt>
						<dd>
							<ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
								{item.sources.map((source) => (
									<li key={source.label}>
										{source.to ? (
											<Link to={source.to} hash={source.hash}>
												{source.label}
											</Link>
										) : source.href ? (
											<a href={source.href}>{source.label}</a>
										) : (
											source.label
										)}
									</li>
								))}
							</ul>
						</dd>
					</div>
				</dl>
			</details>
		</div>
	);
}

export { BacklogEntry };
