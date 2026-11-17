import toast from "../../../../../../docs/evidence/chama-loja-card-flow/final-review/toast-mobile.png";
import form from "../../../../../../docs/evidence/chama-loja-central/form-desktop.png";
import tracking from "../../../../../../docs/evidence/chama-loja-central/tracking-desktop.png";

export function LojaShowcase() {
	return (
		<>
			<p>
				Da primeira solicitação ao retorno: o formulário organiza o assunto e o
				contato, a revisão antecede o envio e o acompanhamento mantém o contexto
				do pedido. Gabriel é o entregador desta demonstração.
			</p>
			{[
				{
					src: form,
					alt: "Formulário da Loja com referência, mensagem e contato recolhível à esquerda; explicação ilustrada do primeiro retorno à direita.",
					caption:
						"01 · Pedir retorno. Campos com ajuda, contato recolhível e um estado vazio que explica os próximos passos.",
				},
				{
					src: tracking,
					alt: "Pedido 1042 com status ao lado do número, nome e telefone em badges, ligação visual entre Z Deli e Gabriel e pendência à direita.",
					caption:
						"02 · Acompanhar. Mensagem, participantes e atividade têm hierarquia própria. A espera fica junto da observação no card lateral.",
				},
			].map((capture) => (
				<figure key={capture.src}>
					<a
						href={capture.src}
						target="_blank"
						rel="noreferrer"
						aria-label={`Ampliar captura: ${capture.caption} (abre em nova aba)`}
					>
						<img
							src={capture.src}
							alt={capture.alt}
							width={1440}
							height={1000}
							loading="lazy"
							className="block h-auto w-full rounded-xl border border-border"
						/>
					</a>
					<figcaption>{capture.caption}</figcaption>
				</figure>
			))}
			<div className="grid items-start gap-6 sm:grid-cols-2">
				<div>
					<h3 className="themed:font-brand-heading themed:font-display">
						03 · Confirmar, sem perder o contexto
					</h3>
					<p>
						O feedback “Chama enviado!” usa teal escuro e informa quem recebeu o
						pedido. O card continua sendo o ponto de acesso aos detalhes.
					</p>
					<p>
						No histórico móvel, filtros, colunas e exportação dividem a mesma
						linha. Expandir um contato alinha rótulos e valores e apresenta a
						mensagem uma única vez.
					</p>
					<p className="text-sm text-muted-foreground">
						Capturas reais de cenários controlados da Loja. O envio mostrado foi
						executado em ambiente isolado; estas imagens não alteram a operação
						compartilhada.
					</p>
				</div>
				<figure>
					<a
						href={toast}
						target="_blank"
						rel="noreferrer"
						aria-label="Ampliar confirmação no celular (abre em nova aba)"
					>
						<img
							src={toast}
							alt="Confirmação Chama enviado! em teal escuro no celular, seguida pelo acompanhamento e card de aguardando retorno."
							width={390}
							height={1335}
							loading="lazy"
							className="mx-auto block h-auto w-full max-w-64 rounded-xl border border-border"
						/>
					</a>
					<figcaption>Confirmação e acompanhamento no celular.</figcaption>
				</figure>
			</div>
		</>
	);
}
