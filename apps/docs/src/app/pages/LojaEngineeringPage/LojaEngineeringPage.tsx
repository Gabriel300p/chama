import source from "../../../../../../docs/architecture/loja-finalizacao.md?url&no-inline";
import benchmark from "../../../../../../docs/evidence/chama-loja-card-flow/final-review/benchmark.json?url&no-inline";
import publication from "../../../../../../docs/evidence/chama-loja-card-flow/final-review/public-readback.json?url&no-inline";
import verification from "../../../../../../docs/evidence/chama-loja-card-flow/final-review/verification.json?url&no-inline";
import { documentSections } from "../../../shared/components/DocumentContent/sections";
import body from "../../../shared/content/engineering/loja.md?raw";
import { DocPage } from "../DocPage/DocPage";
import { LojaShowcase } from "./LojaShowcase";

const sections = documentSections(body);

export function LojaEngineeringPage() {
	return (
		<DocPage
			category="Engenharia / Loja"
			title="Um pedido. O retorno mais perto."
			description="Como a Loja organiza o pedido de retorno, ajuda a conferir os dados e acompanha a conversa. Veja a experiência e as mudanças por trás dela."
			sections={[
				{
					id: "demonstracao",
					title: "Conheça a Loja atual",
					content: (
						<>
							<p>
								<a
									href="https://chama-loja.vercel.app/"
									target="_blank"
									rel="noreferrer"
								>
									Abrir a Loja publicada (nova aba) ↗
								</a>
							</p>
							<LojaShowcase />
						</>
					),
				},
				{
					id: "roteiro",
					title: "Um roteiro para experimentar",
					content: (
						<ol>
							<li>
								Comece uma nova solicitação e preencha pedido, mensagem e
								contato para retorno. Recolha e reabra o contato pelo cabeçalho.
							</li>
							<li>
								Escolha “Revisar solicitação”. Confira os dados e volte para
								editar. O envio acontece somente ao confirmar.
							</li>
							<li>
								Depois de confirmar, acompanhe o pedido. Clique no card já
								selecionado para abrir seus detalhes, inclusive quando houver
								apenas um.
							</li>
							<li>
								Em “Meus contatos”, combine busca e filtros, expanda uma linha
								no celular e exporte o recorte em CSV.
							</li>
						</ol>
					),
				},
				...sections,
				{
					id: "evidencias",
					title: "Consultar as evidências",
					content: (
						<>
							<p>
								Para aprofundar: a avaliação completa, os testes e as medições
								da revisão de 16/11/2026.
							</p>
							<ul>
								<li>
									<a href={source} download="loja-avaliacao.md">
										Avaliação completa e código antes/depois
									</a>
								</li>
								<li>
									<a href={verification} download="loja-verificacoes.json">
										Testes, cenários e limites da validação
									</a>
								</li>
								<li>
									<a href={benchmark} download="loja-performance.json">
										Amostras comparadas de performance
									</a>
								</li>
								<li>
									<a href={publication} download="loja-publicacao.json">
										Conferência dos arquivos publicados
									</a>
								</li>
							</ul>
						</>
					),
				},
			]}
		/>
	);
}
