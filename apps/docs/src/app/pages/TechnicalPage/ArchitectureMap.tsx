const Layers = [
	{
		title: "Experiências",
		technology: "React · Vercel",
		text: "Loja, Entregador e Admin. Cada app controla sua interface e seu cache temporário.",
		detail:
			"UI e assets fornecem apresentação. Data usa os contratos do domínio; o acesso normal usa Transport por HTTP/SSE.",
	},
	{
		title: "Comunicação",
		technology: "HTTPS · HTTP + SSE",
		text: "Cada origem encaminha /api ao mesmo processo público. HTTP leva dados; SSE avisa mudanças.",
		detail:
			"O rewrite da Vercel alcança o Tailscale Funnel existente. A Central é documentação; não é um gateway obrigatório dos apps.",
	},
	{
		title: "Regras e estado",
		technology: "Node.js · memória",
		text: "A API valida os contratos e altera o ContactStore compartilhado. Não há banco durável.",
		detail:
			"Domain define os contratos; Mock implementa regras e fixtures; a API conserva a operação em um único processo da VPS.",
	},
];

function ArchitectureMap() {
	return (
		<figure className="my-8" aria-label="Mapa atual da execução pública">
			<div className="grid gap-3 lg:grid-cols-3">
				{Layers.map((layer, index) => (
					<div key={layer.title} className="min-w-0 rounded-lg bg-card p-5">
						<p className="text-xs font-semibold text-muted-foreground">
							{String(index + 1).padStart(2, "0")} / {layer.technology}
						</p>
						<h3 className="themed:font-brand-heading themed:font-display my-3 font-display text-xl">
							{layer.title}
						</h3>
						<p className="text-sm text-muted-foreground">{layer.text}</p>
						<details className="mt-4 text-sm">
							<summary className="cursor-pointer py-2 text-foreground">
								Responsabilidades
							</summary>
							<p className="pt-2 text-muted-foreground">{layer.detail}</p>
						</details>
					</div>
				))}
			</div>
			<figcaption className="mt-4 text-sm leading-relaxed text-muted-foreground">
				Leitura: experiências → comunicação → regras e estado. As respostas e os
				eventos voltam às experiências. Web Push sai da API para o serviço do
				navegador e o aparelho autorizado; seu recebimento não confirma
				atendimento.
			</figcaption>
		</figure>
	);
}
export { ArchitectureMap };
