import { ButtonPlayground } from "../../shared/components/ButtonPlayground";
import { SOURCE } from "../../shared/content/source";
import { DocPage } from "./DocPage/DocPage";

function ButtonPage() {
	return (
		<DocPage
			category="Components / @chama/ui"
			title="Button"
			description="Inicia uma ação e comunica sua importância. A demonstração usa a mesma implementação importada pelos apps do Chama."
			sections={[
				{
					id: "uso",
					title: "Quando usar",
					content: (
						<>
							<p>
								Use para enviar uma solicitação, confirmar uma conversa ou abrir
								um controle. O rótulo deve antecipar a ação: “Pedir retorno”
								descreve o próximo passo da Loja.
							</p>
							<p>
								Reserve a maior ênfase para a ação principal. Para navegar entre
								páginas, use um link; <code>asChild</code> permite compor a
								aparência do botão com outro elemento sem trocar sua semântica.
							</p>
						</>
					),
				},
				{
					id: "demo",
					title: "Demonstração interativa",
					content: <ButtonPlayground />,
				},
				{
					id: "variantes",
					title: "Variantes e tamanhos",
					content: (
						<>
							<div
								className={
									"docs-table max-w-full overflow-x-auto [&_table]:text-size-sm [&_table]:text-left [&_th]:py-4 [&_th]:px-3 [&_td]:py-4 [&_td]:px-3 [&_th]:border-b [&_th]:[border-bottom-style:solid] [&_th]:border-b-(--border) [&_td]:border-b [&_td]:[border-bottom-style:solid] [&_td]:border-b-(--border) [&_th]:align-top [&_td]:align-top [&_thead]:bg-(--secondary) [&_tbody_th]:font-semibold max-760:[&_th]:py-3 max-760:[&_th]:px-2 max-760:[&_td]:py-3 max-760:[&_td]:px-2 rounded-lg [&_table]:w-full [&_table]:leading-[1.65] [&_th]:whitespace-normal"
								}
							>
								<table>
									<thead>
										<tr>
											<th>Variante existente</th>
											<th>Tratamento atual</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<th>default</th>
											<td>Ação laranja, texto escuro.</td>
										</tr>
										<tr>
											<th>destructive</th>
											<td>Fundo de erro; reservar para ações destrutivas.</td>
										</tr>
										<tr>
											<th>outline</th>
											<td>Borda e fundo transparente.</td>
										</tr>
										<tr>
											<th>secondary / simple</th>
											<td>
												Superfície secundária; implementações próximas,
												preservadas da base.
											</td>
										</tr>
										<tr>
											<th>ghost</th>
											<td>Sem fundo em repouso; feedback no hover.</td>
										</tr>
										<tr>
											<th>link</th>
											<td>
												Aparência de link; não altera a semântica por si só.
											</td>
										</tr>
									</tbody>
								</table>
							</div>
							<p>
								Tamanhos disponíveis: <code>default</code>, <code>sm</code>,{" "}
								<code>md</code>, <code>lg</code> e <code>icon</code>. O tema
								opcional garante altura mínima de 48 px, inclusive em sm. O
								tamanho icon usa 48 × 48 px; sem o novo tema, os usos anteriores
								mantêm 44 px.
							</p>
							<p>
								Disponibilidade na biblioteca não significa uso em todos os
								fluxos. Esta página não cria novas variantes.
							</p>
						</>
					),
				},
				{
					id: "estados",
					title: "Estados e acessibilidade",
					content: (
						<>
							<ul>
								<li>
									Hover altera a aparência conforme a variante; pressionar
									aplica escala 0,98.
								</li>
								<li>
									Tab alcança botões habilitados; Enter e Espaço acionam o botão
									nativo.
								</li>
								<li>
									Disabled usa o atributo nativo, reduz opacidade e bloqueia
									interação.
								</li>
								<li>
									Foco visível combina estilos do componente e do CSS
									compartilhado.
								</li>
								<li>
									Botões apenas com ícone exigem nome acessível. Cor não deve
									ser o único sinal de uma ação destrutiva.
								</li>
							</ul>
							<p>
								Não existe prop dedicada de loading. O formulário atual controla
								envio em andamento no próprio fluxo. Ao compor com{" "}
								<code>asChild</code>, cabe ao elemento filho preservar nome,
								teclado e semântica; um link não ganha desabilitação nativa de
								botão.
							</p>
						</>
					),
				},
				{
					id: "api",
					title: "Propriedades e implementação",
					content: (
						<>
							<div
								className={
									"docs-table max-w-full overflow-x-auto [&_table]:text-size-sm [&_table]:text-left [&_th]:py-4 [&_th]:px-3 [&_td]:py-4 [&_td]:px-3 [&_th]:border-b [&_th]:[border-bottom-style:solid] [&_th]:border-b-(--border) [&_td]:border-b [&_td]:[border-bottom-style:solid] [&_td]:border-b-(--border) [&_th]:align-top [&_td]:align-top [&_thead]:bg-(--secondary) [&_tbody_th]:font-semibold max-760:[&_th]:py-3 max-760:[&_th]:px-2 max-760:[&_td]:py-3 max-760:[&_td]:px-2 rounded-lg [&_table]:w-full [&_table]:leading-[1.65] [&_th]:whitespace-normal"
								}
							>
								<table>
									<thead>
										<tr>
											<th>Propriedade</th>
											<th>Padrão</th>
											<th>Contrato</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<th>variant</th>
											<td>default</td>
											<td>Variantes CVA existentes.</td>
										</tr>
										<tr>
											<th>size</th>
											<td>default</td>
											<td>Tamanhos CVA existentes.</td>
										</tr>
										<tr>
											<th>asChild</th>
											<td>false</td>
											<td>Composição via Radix Slot.</td>
										</tr>
										<tr>
											<th>disabled, type, onClick, aria-*</th>
											<td>Nativo</td>
											<td>Props de button encaminhadas ao elemento.</td>
										</tr>
										<tr>
											<th>className</th>
											<td>—</td>
											<td>Composição de classes pelo helper cn.</td>
										</tr>
									</tbody>
								</table>
							</div>
							<p>
								Tokens relevantes: primary, foreground, secondary, destructive,
								ring, border e accent. Raio no novo tema: 8 px; o tema anterior
								mantém 10 px. Sempre explicite <code>type="button"</code> em
								ações que não submetem um formulário.
							</p>
							<p>
								<a
									href={`${SOURCE}packages/ui/src/primitives/Button/index.tsx`}
								>
									Implementação ↗
								</a>{" "}
								·{" "}
								<a
									href={`${SOURCE}packages/ui/src/primitives/Button/styles.ts`}
								>
									Variantes ↗
								</a>{" "}
								·{" "}
								<a href={`${SOURCE}packages/ui/src/styles.css`}>
									CSS compartilhado ↗
								</a>
							</p>
						</>
					),
				},
				{
					id: "referencias",
					title: "Referência de documentação",
					content: (
						<p>
							A estrutura adapta{" "}
							<a href="https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines">
								Carbon Button Guidelines
							</a>{" "}
							e{" "}
							<a href="https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications">
								Specifications
							</a>
							. Os nomes, tokens e comportamentos apresentados acima pertencem à
							implementação Chama; não são a API do Carbon.
						</p>
					),
				},
			]}
		/>
	);
}
export { ButtonPage };
