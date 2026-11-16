import { Link, useLocation } from "@tanstack/react-router";
import curves from "../../../../brand/case/assets/graphics/grafismo-encontro.svg";
import pattern from "../../../../brand/case/assets/graphics/padrao-chama.svg";
import hero from "../../../../brand/case/assets/photos/hero-bairro-v21.webp";
import shop from "../../../../brand/case/assets/photos/loja-editorial-v21.webp";
import { DocPage } from "../DocPage";
import type { DocPageProps } from "../DocPage/types";

const kit = (path: string) => `${import.meta.env.BASE_URL}kit/${path}`;
const palette = [
	["Laranja", "#EA580C", "Principal e ação"],
	["Teal", "#134E4A", "Apoio contextual"],
	["Creme", "#FEF3C7", "Aplicações da marca"],
	["Sálvia", "#A7C4B5", "Detalhes e grafismos"],
	["Navy", "#0F172A", "Assinatura em fundo claro"],
	["Slate", "#334155", "Apoio"],
];
const chapterLinks = [
	["logotipo", "Logo e proteção", "Assinaturas, proporção, respiro e mínimos."],
	["cores", "Paleta da marca", "Cores de identidade e seus papéis."],
	["tipografia", "Tipografia", "Bricolage Grotesque e Manrope."],
	["grafismos", "Grafismos", "Curvas de encontro e repetição do símbolo."],
	["aplicacoes", "Aplicações", "Oito cenas, da tela à rua."],
	[
		"arquivos",
		"Arquivos e downloads",
		"Kit, fontes, vetores e artes editáveis.",
	],
];
function ChapterLinks() {
	return (
		<div className="brand-chapter-grid">
			{chapterLinks.map(([path, title, text]) => (
				<Link key={path} to={`/brand/${path}`}>
					<strong>{title}</strong>
					<span>{text}</span>
					<span aria-hidden="true">↗</span>
				</Link>
			))}
		</div>
	);
}
function BrandDevice({ tablet }: { tablet: boolean }) {
	return (
		<div
			className="docs-brand-device"
			data-device={tablet ? "tablet" : "phone"}
		>
			<img
				src={kit(`aplicacoes/${tablet ? "tablet" : "celular"}-restaurado.webp`)}
				width="1448"
				height="1086"
				loading="lazy"
				alt={
					tablet
						? "Tablet no balcão, em base criada com IA"
						: "Celular na mão do entregador, em base criada com IA"
				}
			/>
			<div data-screen-slot>
				<img
					src={kit("logos/svg/chama-horizontal-reverso.svg")}
					width="856"
					height="256"
					alt="chama"
					loading="lazy"
				/>
				<p>
					{tablet ? "A conversa começa aqui." : "Gente perto. Conversa aberta."}
				</p>
			</div>
		</div>
	);
}
function LogoPanel() {
	return (
		<div className="brand-logo-grid">
			<figure className="brand-panel brand-panel-light">
				<img
					src={kit("logos/svg/chama-horizontal-colorido.svg")}
					width="856"
					height="256"
					alt="Símbolo laranja com abertura na base e letreiro chama em navy"
				/>
				<figcaption>Principal · sobre fundo claro</figcaption>
			</figure>
			<figure className="brand-panel brand-panel-dark">
				<img
					src={kit("logos/svg/chama-horizontal-reverso.svg")}
					width="856"
					height="256"
					alt="Símbolo laranja e letreiro creme"
				/>
				<figcaption>Reversa · sobre fundo escuro</figcaption>
			</figure>
		</div>
	);
}
const chapters: Record<string, DocPageProps> = {
	"/brand": {
		category: "Marca / Chama",
		title: "Uma identidade para aproximar.",
		description:
			"A marca aprovada, organizada para consultar, aplicar e compartilhar. Kit 2.1.1 · C — Assinatura, refinamento arredondado e aberto na base.",
		sections: [
			{
				id: "identidade",
				title: "O bairro chama. A conversa começa.",
				content: (
					<>
						<LogoPanel />
						<p>
							A chama dá forma ao nome e ao calor do encontro. O contorno
							vertical e arredondado mantém uma abertura transparente na base. O
							símbolo menor junto ao letreiro traz leveza, inclusive em
							negativo.
						</p>
						<div className="brand-editorial-pair">
							<img
								src={hero}
								width="1448"
								height="1086"
								alt="Entregador de bicicleta pelo bairro, em cena criada com IA"
							/>
							<img
								src={shop}
								width="1122"
								height="1402"
								alt="Lojista na porta do comércio, em cena criada com IA"
							/>
						</div>
						<p>
							Fotografias e bases de mockup criadas com IA; logos e textos
							aplicados a partir dos vetores aprovados. As cenas não retratam
							pessoas ou estabelecimentos reais.
						</p>
					</>
				),
			},
			{ id: "consulta", title: "Consulte a marca", content: <ChapterLinks /> },
			{
				id: "interface",
				title: "Da identidade à interface",
				content: (
					<>
						<p>
							O laranja destaca a ação. O teal acolhe contexto. Superfícies
							neutras deixam a informação aparecer. Os{" "}
							<Link to="/foundations">fundamentos</Link> traduzem isso em dois
							temas reutilizáveis.
						</p>
						<p>
							A Central já adota essa base. Loja, Entregador e Admin preservam
							suas revisões próprias; a adoção do tema nesses apps será uma
							migração separada.
						</p>
					</>
				),
			},
			{
				id: "historico",
				title: "Histórico da identidade",
				content: (
					<details className="brand-history">
						<summary>Consultar estudos anteriores</summary>
						<p>
							O estudo B — Ritmo de bairro e o primeiro kit C registram etapas
							anteriores. A referência atual é o kit 2.1.1, com símbolo
							refinado. Nenhum estudo anterior substitui a assinatura aprovada.
						</p>
						<a href="https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto/tree/feat/chama-v1/brand/ritmo-de-bairro">
							Estudo B e arquivos de origem ↗
						</a>
					</details>
				),
			},
		],
	},
	"/brand/logotipo": {
		category: "Marca / Logo",
		title: "Um desenho para preservar.",
		description:
			"Assinaturas prontas em vetor. O letreiro tem dois “a” personalizados; digitar o nome na fonte não reproduz o logo.",
		sections: [
			{
				id: "assinaturas",
				title: "Assinaturas aprovadas",
				content: (
					<>
						<LogoPanel />
						<div className="brand-symbol-row">
							{["colorido", "branco", "preto"].map((variant) => (
								<figure className={`brand-symbol-${variant}`} key={variant}>
									<img
										src={kit(`logos/svg/chama-simbolo-${variant}.svg`)}
										alt={`Símbolo aprovado, versão ${variant}`}
										width="128"
										height="128"
									/>
									<figcaption>{variant}</figcaption>
								</figure>
							))}
						</div>
					</>
				),
			},
			{
				id: "protecao",
				title: "Proteção e mínimos",
				content: (
					<>
						<p>
							Reserve ao redor da assinatura pelo menos ¼ da altura visível da
							chama. Preserve a proporção entre símbolo e letreiro e mantenha o
							recorte inferior transparente.
						</p>
						<div className="docs-table">
							<table>
								<thead>
									<tr>
										<th>Versão</th>
										<th>Largura mínima</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<td>Horizontal</td>
										<td>120 px</td>
									</tr>
									<tr>
										<td>Vertical</td>
										<td>100 px</td>
									</tr>
									<tr>
										<td>Símbolo colorido</td>
										<td>32 px</td>
									</tr>
									<tr>
										<td>Símbolo de uma cor</td>
										<td>16 px</td>
									</tr>
								</tbody>
							</table>
						</div>
					</>
				),
			},
			{
				id: "cuidados",
				title: "Como aplicar",
				content: (
					<>
						<ul>
							<li>Use o vetor adequado ao fundo e mantenha contraste.</li>
							<li>
								Preserve cores, contorno, abertura e proporções originais.
							</li>
							<li>
								Não incline, estique, feche a base ou acrescente efeitos ao
								logo.
							</li>
						</ul>
						<p>
							<Link to="/components/brand">
								Usar a assinatura no componente Brand →
							</Link>
						</p>
					</>
				),
			},
		],
	},
	"/brand/cores": {
		category: "Marca / Cor",
		title: "Cor com intenção.",
		description:
			"A paleta da identidade e o sistema de cores da interface têm responsabilidades distintas.",
		sections: [
			{
				id: "paleta",
				title: "Paleta aprovada",
				content: (
					<>
						<div className="brand-palette">
							{palette.map(([name, color, role]) => (
								<figure key={name}>
									<div className="brand-swatch" style={{ background: color }} />
									<figcaption>
										<strong>{name}</strong>
										<code>{color}</code>
										<span>{role}</span>
									</figcaption>
								</figure>
							))}
						</div>
						<p>
							O laranja-luz <code>#F5A261</code> é reservado à camada interna do
							símbolo. Não o usar como nova cor de destaque da interface.
						</p>
					</>
				),
			},
			{
				id: "papeis",
				title: "Marca, ação e significado",
				content: (
					<>
						<p>
							Laranja não identifica todo elemento clicável; ações secundárias
							permanecem neutras. Teal não significa sucesso por padrão. Os
							estados de confirmação, atenção, erro e informação têm tokens
							semânticos próprios, acompanhados de texto e ícone.
						</p>
						<p>
							<Link to="/foundations/colors">
								Consultar os tokens dos temas e o contraste →
							</Link>
						</p>
					</>
				),
			},
		],
	},
	"/brand/tipografia": {
		category: "Marca / Tipografia",
		title: "Tem voz. Tem clareza.",
		description:
			"Bricolage Grotesque nos títulos. Manrope nos textos, rótulos e dados. Fontes locais, sob licença OFL.",
		sections: [
			{
				id: "familias",
				title: "Duas famílias, funções claras",
				content: (
					<div className="brand-type-grid">
						<div>
							<span>BRICOLAGE GROTESQUE</span>
							<p className="brand-display-sample">
								Perto faz
								<br />
								diferença.
							</p>
							<p>Aa Bb Cc · 0123456789 · á é í ó ú ç</p>
						</div>
						<div>
							<span>MANROPE</span>
							<p className="brand-body-sample">
								Pode chamar.
								<br />A gente conversa.
							</p>
							<p>
								Informação organizada, leitura contínua e uma mensagem direta
								para quem está no balcão ou na rua.
							</p>
						</div>
					</div>
				),
			},
			{
				id: "logo",
				title: "Letreiro e texto são coisas diferentes",
				content: (
					<p>
						Os dois “a” personalizados pertencem somente ao vetor do logo. Os
						textos de interface usam as famílias distribuídas, sem alterar os
						glifos.{" "}
						<Link to="/foundations/typography">
							Consultar a escala de interface →
						</Link>
					</p>
				),
			},
			{
				id: "fontes",
				title: "Arquivos e licença",
				content: (
					<p>
						<a href={kit("fonts/bricolage.woff2")} download>
							Bricolage · WOFF2 ↘
						</a>
						{" · "}
						<a href={kit("fonts/manrope.woff2")} download>
							Manrope · WOFF2 ↘
						</a>
						{" · "}
						<Link to="/brand/arquivos">Fontes e licenças no kit</Link>
					</p>
				),
			},
		],
	},
	"/brand/grafismos": {
		category: "Marca / Grafismos",
		title: "O encontro se espalha.",
		description:
			"Curvas e repetição ampliam a linguagem com espaço para a mensagem aparecer.",
		sections: [
			{
				id: "sistema",
				title: "Linhas de encontro e repetição",
				content: (
					<div className="brand-application-grid">
						<figure>
							<img
								src={curves}
								width="1448"
								height="1086"
								alt="Curvas sálvia se aproximam em fundo teal"
							/>
							<figcaption>Linhas de encontro</figcaption>
						</figure>
						<figure>
							<img
								src={pattern}
								width="1448"
								height="1086"
								alt="Repetição espaçada do símbolo em fundo escuro"
							/>
							<figcaption>Repetição com respiro</figcaption>
						</figure>
					</div>
				),
			},
			{
				id: "uso",
				title: "Aplicar com moderação",
				content: (
					<>
						<p>
							Use grafismos em áreas de apoio, capas e peças de comunicação.
							Preserve áreas de leitura, contraste e proteção da assinatura.
							Campos, tabelas e mensagens de erro precisam continuar claros.
						</p>
						<p>
							<Link to="/brand/arquivos">Baixar arquivos editáveis →</Link>
						</p>
					</>
				),
			},
		],
	},
	"/brand/aplicacoes": {
		category: "Marca / Aplicações",
		title: "Da tela para a rua.",
		description:
			"Oito aplicações conceituais da mesma identidade. Dispositivos com arte da marca, preparados para receber telas reais depois.",
		sections: [
			{
				id: "cenas",
				title: "A marca no bairro",
				content: (
					<div className="brand-application-grid">
						{[
							["mockup-celular", "Celular"],
							["mockup-tablet", "Tablet"],
							["balcao", "Placa de balcão"],
							["vitrine", "Adesivo de vitrine"],
							["camiseta", "Camiseta"],
							["bolsa", "Bolsa de entrega"],
							["cartazes", "Cartazes"],
							["posts", "Conteúdo social"],
						].map(([file, title]) => (
							<figure key={file}>
								{file.startsWith("mockup-") ? (
									<BrandDevice tablet={file === "mockup-tablet"} />
								) : (
									<img
										src={kit(`aplicacoes/${file}.svg`)}
										loading="lazy"
										width="1448"
										height="1086"
										alt={`${title}: aplicação conceitual da marca Chama em base criada com IA`}
									/>
								)}
								<figcaption>{title}</figcaption>
							</figure>
						))}
					</div>
				),
			},
			{
				id: "adaptar",
				title: "Preparar novas peças",
				content: (
					<p>
						Os SVGs editáveis mantêm a identidade em vetores. Os dispositivos
						mostram arte de apresentação, sem sugerir uma integração concluída
						com os apps. Consulte os arquivos do kit para substituir o conteúdo
						mantendo o enquadramento.
					</p>
				),
			},
		],
	},
	"/brand/arquivos": {
		category: "Marca / Arquivos",
		title: "Pode levar. Pode chamar.",
		description:
			"Kit publicado 2.1.1: logos, ícones, fontes, licenças, grafismos e aplicações editáveis. Os novos temas da Central são distribuídos separadamente.",
		sections: [
			{
				id: "kit",
				title: "Kit completo",
				content: (
					<>
						<a
							className="brand-download"
							href={kit("chama-brand-kit-v2-1-1.zip")}
							download
						>
							Baixar brand kit 2.1.1 ↘
						</a>
						<p>
							ZIP · símbolo aprovado, fontes e licenças incluídas. Fotografias
							de IA, logo e textos aplicados em arquivos editáveis.
						</p>
					</>
				),
			},
			{
				id: "avulsos",
				title: "Arquivos para consulta",
				content: (
					<ul>
						<li>
							<a href={kit("logos/svg/chama-horizontal-colorido.svg")} download>
								Logo principal · SVG ↘
							</a>
						</li>
						<li>
							<a href={kit("logos/svg/chama-horizontal-reverso.svg")} download>
								Logo reverso · SVG ↘
							</a>
						</li>
						<li>
							<a href={kit("tokens/tokens.json")} download>
								Paleta da marca · JSON ↘
							</a>
						</li>
						<li>
							<a href={kit("README.md")} download>
								Conteúdo do kit e instruções ↘
							</a>
						</li>
						<li>
							<a href={kit("CREDITOS.md")} download>
								Créditos e licenças ↘
							</a>
						</li>
					</ul>
				),
			},
			{
				id: "temas",
				title: "Temas de interface",
				content: (
					<>
						<p>
							O guia escuro do kit continua preservado. A Central acrescenta o
							tema claro e oferece uma implementação reutilizável para os dois
							modos.
						</p>
						<p>
							<Link to="/foundations">
								Consultar e exportar os temas atuais →
							</Link>
						</p>
					</>
				),
			},
		],
	},
};
export function BrandChapters() {
	const path = useLocation({ select: (location) => location.pathname });
	return <DocPage {...(chapters[path] ?? chapters["/brand"])} />;
}
