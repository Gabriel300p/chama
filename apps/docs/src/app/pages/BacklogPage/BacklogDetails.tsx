import { Link } from "@tanstack/react-router";
import type { BacklogItem } from "../../../shared/content/backlog-types";

export function BacklogDetails({ item }: { item: BacklogItem }) {
	return (
		<div className="space-y-6 text-sm leading-relaxed">
			<p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
				{item.id} · {item.status}
			</p>
			<dl className="grid gap-5">
				{[
					["Problema", item.problem],
					["Públicos envolvidos", item.audience],
					["Benefício esperado", item.benefit],
					["Comportamento pretendido", item.behavior],
					["Situação atual", item.current],
					["Dependências", item.dependencies],
				].map(([label, value]) => (
					<div key={label}>
						<dt className="font-semibold text-foreground">{label}</dt>
						<dd className="mt-1 text-muted-foreground">{value}</dd>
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
										<Link
											className="text-brand-link underline underline-offset-4"
											to={source.to}
											hash={source.hash}
										>
											{source.label}
										</Link>
									) : source.href ? (
										<a
											className="text-brand-link underline underline-offset-4"
											href={source.href}
										>
											{source.label}
										</a>
									) : (
										source.label
									)}
								</li>
							))}
						</ul>
					</dd>
				</div>
			</dl>
		</div>
	);
}
